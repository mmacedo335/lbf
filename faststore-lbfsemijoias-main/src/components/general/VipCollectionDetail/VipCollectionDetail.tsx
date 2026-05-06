import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import styles from "./VipCollectionDetail.module.scss";
import { useIsMobile } from "../VipCollectionsShowcase/VipCollectionsShowcase";
import VipGuard from "../VipGuard";

type Img = {
  url: string;
  alt?: string;
  title?: string;
  skuCode?: string;
  variant?: string;
  typeLabel?: string;
};

type Group = {
  title: string;
  images: Img[];
  downloadHref?: string;
  viewMoreHref?: string;
};

export interface VipCollectionDetailProps {
  breadcrumbBaseHref?: string;
  breadcrumbAreaLabel?: string;

  vipTitle?: string;
  monthLabel: string;
  collectionTitle: string;

  descriptionTitle?: string;
  descriptionHtml: string;

  groups: Group[];

  downloadAllHref?: string;
  downloadCatalogHref?: string;
}

const slug = (s = "") =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

const guessExt = (url: string, ct?: string | null) => {
  const m = /\.([a-z0-9]{3,4})(?:$|\?)/i.exec(url);
  if (m) return `.${m[1].toLowerCase()}`;
  if (ct?.includes("jpeg")) return ".jpg";
  if (ct?.includes("png")) return ".png";
  if (ct?.includes("webp")) return ".webp";
  return "";
};

export default function VipCollectionDetail({
  monthLabel,
  collectionTitle,
  descriptionTitle = "Saiba mais sobre a Coleção",
  descriptionHtml,
  groups,
  downloadAllHref,
  downloadCatalogHref,
}: VipCollectionDetailProps) {
  const isMobile = useIsMobile(1024);

  const teasers = groups
    .map((g, idx) => ({ title: g.title, img: g.images?.[0], groupIdx: idx }))
    .filter((t) => t.img?.url)
    .slice(0, 3);

  const [modal, setModal] = useState<null | {
    groupIdx: number;
    index: number;
  }>(null);

  const openModal = useCallback((groupIdx: number, index: number) => {
    setModal({ groupIdx, index });
    document.documentElement.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setModal(null);
    document.documentElement.style.overflow = "";
  }, []);

  const nextImage = useCallback(() => {
    if (!modal) return;
    const imgs = groups[modal.groupIdx]?.images ?? [];
    if (!imgs.length) return;
    const next = (modal.index + 1) % imgs.length;
    setModal({ ...modal, index: next });
  }, [modal, groups]);

  const prevImage = useCallback(() => {
    if (!modal) return;
    const imgs = groups[modal.groupIdx]?.images ?? [];
    if (!imgs.length) return;
    const prev = (modal.index - 1 + imgs.length) % imgs.length;
    setModal({ ...modal, index: prev });
  }, [modal, groups]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!modal) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal, closeModal, nextImage, prevImage]);

  const currentGroup = modal ? groups[modal.groupIdx] : null;
  const currentImages = currentGroup?.images ?? [];
  const currentImage = modal ? currentImages[modal.index] : null;
  const total = currentImages.length;
  const counter = modal ? `${modal.index + 1} de ${total}` : "";
  const currentType = (
    currentImage?.typeLabel ||
    currentGroup?.title ||
    ""
  ).toString();

  const [isDownloadingAll, setIsDownloadingAll] = useState(false);
  const [downloadingGroupIdx, setDownloadingGroupIdx] = useState<number | null>(
    null
  );

  // Só usa link externo quando for realmente um .zip/.7z/.rar
  const useLinkForAll =
    !!downloadAllHref && /\.(zip|7z|rar)(\?|$)/i.test(downloadAllHref);

  const downloadAllFromGroup = useCallback(
    async (g: Group, groupIdx: number) => {
      if (!g.images?.length) return;
      setDownloadingGroupIdx(groupIdx);

      try {
        const JSZip = (await import("jszip")).default;
        const zip = new JSZip();
        const folder = zip.folder(slug(g.title) || "grupo")!;

        const concurrency = 4;
        let cursor = 0;
        const failures: string[] = [];

        const worker = async () => {
          while (cursor < g.images.length) {
            const i = cursor++;
            const img = g.images[i];
            try {
              const res = await fetch(img.url, { cache: "force-cache" });
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              const blob = await res.blob();
              const ext = guessExt(img.url, res.headers.get("content-type"));
              const base =
                img.skuCode || img.title || img.variant || `imagem-${i + 1}`;
              const name = `${slug(base)}${ext}`;
              folder.file(name, blob);
            } catch (e) {
              console.warn("Falhou imagem:", img.url, e);
              failures.push(img.url);
            }
          }
        };

        await Promise.all(
          Array.from({ length: Math.min(concurrency, g.images.length) }, worker)
        );

        const zipBlob = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(zipBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${slug(collectionTitle)}-${slug(g.title)}.zip`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);

        if (failures.length) {
          alert(
            `Algumas imagens não puderam ser baixadas (${failures.length}). O restante foi incluído no ZIP.`
          );
        }
      } catch (err) {
        console.error(err);
        alert("Não foi possível gerar o ZIP. Tente novamente mais tarde.");
      } finally {
        setDownloadingGroupIdx(null);
      }
    },
    [collectionTitle]
  );

  const downloadWholeCollection = useCallback(async () => {
    try {
      setIsDownloadingAll(true);
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();

      const concurrency = 6;
      const failures: string[] = [];

      const addGroup = async (g: Group) => {
        if (!g.images?.length) return;
        const folder = zip.folder(slug(g.title) || "grupo")!;
        let cursor = 0;

        const worker = async () => {
          while (cursor < g.images.length) {
            const i = cursor++;
            const img = g.images[i];
            try {
              const res = await fetch(img.url, { cache: "force-cache" });
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              const blob = await res.blob();
              const ext = guessExt(img.url, res.headers.get("content-type"));
              const base =
                img.skuCode || img.title || img.variant || `imagem-${i + 1}`;
              folder.file(`${slug(base)}${ext}`, blob);
            } catch (e) {
              console.warn("Falhou imagem:", img.url, e);
              failures.push(img.url);
            }
          }
        };

        await Promise.all(
          Array.from({ length: Math.min(concurrency, g.images.length) }, worker)
        );
      };

      for (const g of groups) {
        await addGroup(g);
      }

      const zipBlob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${slug(collectionTitle)}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);

      if (failures.length) {
        alert(
          `Algumas imagens não puderam ser baixadas (${failures.length}). O restante foi incluído no ZIP.`
        );
      }
    } catch (e) {
      console.error(e);
      alert("Não foi possível gerar o ZIP da coleção.");
    } finally {
      setIsDownloadingAll(false);
    }
  }, [groups, collectionTitle]);

  return (
    <VipGuard>
      <section className={styles.wrapper}>
        <div className="container">
          <div className={styles.headerBottom}>
            <h2 className={styles.collectionTitle}>{collectionTitle}</h2>
            <span className={styles.month}>{monthLabel}</span>
          </div>

          <div className={styles.topSplit}>
            <div className={styles.leftCol}>
              <h3 className={styles.descTitle}>{descriptionTitle}</h3>
              <div
                className={styles.descText}
                dangerouslySetInnerHTML={{ __html: descriptionHtml }}
              />

              {isMobile && (
                <div className={styles.ctas}>
                  {useLinkForAll ? (
                    <a
                      href={downloadAllHref}
                      className={styles.btnOutline}
                      rel="noopener"
                    >
                      <i className={styles.iconDownload} aria-hidden />
                      BAIXAR TODA A COLEÇÃO
                    </a>
                  ) : (
                    <button
                      type="button"
                      className={styles.btnOutline}
                      onClick={downloadWholeCollection}
                      disabled={isDownloadingAll}
                    >
                      <i className={styles.iconDownload} aria-hidden />
                      {isDownloadingAll
                        ? "GERANDO..."
                        : "BAIXAR TODA A COLEÇÃO"}
                    </button>
                  )}
                </div>
              )}
            </div>

            <aside className={styles.rightCol}>
              <div className={styles.teasers}>
                {teasers?.map((t) => (
                  <button
                    key={t.title}
                    type="button"
                    className={styles.teaserCard}
                    onClick={() => openModal(t.groupIdx, 0)}
                    aria-label={`Abrir ${t.title}`}
                  >
                    <div className={styles.teaserMedia}>
                      <img src={t.img!.url} alt={t.img!.alt ?? t.title} />
                    </div>
                    <div className={styles.teaserLabel}>{t.title}</div>
                  </button>
                ))}
              </div>

              {!isMobile && (
                <>
                  {useLinkForAll ? (
                    <div className={styles.ctas}>
                      <a
                        href={downloadAllHref}
                        className={styles.btnOutline}
                        rel="noopener"
                      >
                        <i className={styles.iconDownload} aria-hidden />
                        BAIXAR TODAS AS IMAGENS DA COLEÇÃO
                      </a>
                      {downloadCatalogHref && (
                        <Link
                          href={downloadCatalogHref}
                          className={styles.btnSolid}
                        >
                          <i className={styles.iconDownload} aria-hidden />
                          BAIXAR CATÁLOGO
                        </Link>
                      )}
                    </div>
                  ) : (
                    <div className={styles.ctas}>
                      <button
                        type="button"
                        className={styles.btnOutline}
                        onClick={downloadWholeCollection}
                        disabled={isDownloadingAll}
                      >
                        <i className={styles.iconDownload} aria-hidden />
                        {isDownloadingAll
                          ? "GERANDO..."
                          : "BAIXAR TODAS AS IMAGENS DA COLEÇÃO"}
                      </button>
                      {downloadCatalogHref && (
                        <Link
                          href={downloadCatalogHref}
                          className={styles.btnSolid}
                        >
                          <i className={styles.iconDownload} aria-hidden />
                          BAIXAR CATÁLOGO
                        </Link>
                      )}
                    </div>
                  )}
                </>
              )}
            </aside>
          </div>

          <div className={styles.groupsList}>
            {groups?.map((g, gIdx) => (
              <section key={g.title} className={styles.groupCard}>
                <header className={styles.groupHeader}>
                  <h3 className={styles.groupTitle}>{g.title}</h3>

                  <button
                    className={styles.btnSolidSmall}
                    onClick={() => downloadAllFromGroup(g, gIdx)}
                    disabled={downloadingGroupIdx === gIdx}
                  >
                    <i className={styles.iconDownload} aria-hidden />
                    {downloadingGroupIdx === gIdx
                      ? "GERANDO..."
                      : "BAIXAR TODAS"}
                  </button>
                </header>

                {g.images?.length ? (
                  <ul className={styles.galleryRow}>
                    {!isMobile ? (
                      <>
                        {" "}
                        {g.images.slice(0, 5).map((img, idx) => (
                          <li key={`${img.url}-${idx}`}>
                            <button
                              type="button"
                              className={styles.thumb}
                              onClick={() => openModal(gIdx, idx)}
                              aria-label={`Abrir imagem ${idx + 1} de ${
                                g.images.length
                              } do grupo ${g.title}`}
                            >
                              <figure>
                                <img src={img.url} alt={img.alt ?? g.title} />
                              </figure>
                            </button>
                          </li>
                        ))}
                      </>
                    ) : (
                      <>
                        {" "}
                        {g.images.slice(0, 4).map((img, idx) => (
                          <li key={`${img.url}-${idx}`}>
                            <button
                              type="button"
                              className={styles.thumb}
                              onClick={() => openModal(gIdx, idx)}
                              aria-label={`Abrir imagem ${idx + 1} de ${
                                g.images.length
                              } do grupo ${g.title}`}
                            >
                              <figure>
                                <img src={img.url} alt={img.alt ?? g.title} />
                              </figure>
                            </button>
                          </li>
                        ))}
                      </>
                    )}
                  </ul>
                ) : null}

                <div className={styles.groupFooter}>
                  <button
                    className={styles.btnOutlineSmall}
                    onClick={() => openModal(gIdx, 0)}
                  >
                    VER MAIS
                  </button>
                </div>
              </section>
            ))}
          </div>
        </div>

        {modal && currentImage && (
          <div
            className={styles.modalOverlay}
            role="presentation"
            onClick={closeModal}
          >
            <div
              className={styles.modal}
              role="dialog"
              aria-modal="true"
              aria-label={`Visualização ${currentGroup?.title}`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.modalClose}
                aria-label="Fechar"
                onClick={closeModal}
              >
                +
              </button>

              <div className={styles.stage}>
                <img
                  className={styles.stageImg}
                  src={currentImage.url}
                  alt={currentImage.alt ?? currentGroup?.title ?? "Imagem"}
                />
                <div className={styles.counter}>{counter}</div>

                {total > 1 && (
                  <>
                    <button
                      type="button"
                      className={`${styles.navBtn} ${styles.navPrev}`}
                      aria-label="Anterior"
                      onClick={prevImage}
                    ></button>
                    <button
                      type="button"
                      className={`${styles.navBtn} ${styles.navNext}`}
                      aria-label="Próximo"
                      onClick={nextImage}
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              <div className={styles.meta}>
                {currentImage.title && (
                  <h4 className={styles.imageTitle}>{currentImage.title}</h4>
                )}
                {(currentImage.skuCode || currentImage.variant) && (
                  <div className={styles.codeLine}>
                    {currentImage.skuCode}
                    {currentImage.skuCode && currentImage.variant ? " | " : ""}
                    {currentImage.variant}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </VipGuard>
  );
}
