import React, { useState, useCallback } from "react";
import { useSession } from "src/sdk/session";
import Image from "next/image";
import DownloadIcon from "./assets/Download.svg";
import styles from "./DownloadImagesButton.module.scss";

interface DownloadImagesButtonProps {
  images: Array<{
    url: string;
    alternateName?: string;
  }>;
  productName: string;
  productSku?: string;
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

export default function DownloadImagesButton({
  images,
  productName,
  productSku,
}: DownloadImagesButtonProps) {
  const { person } = useSession();
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadAllImages = useCallback(async () => {
    if (!person) {
      return null;
    }

    if (!images?.length) return;

    try {
      setIsDownloading(true);
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();

      const concurrency = 6;
      const failures: string[] = [];

      const imagesToDownload = [...images];

      const downloadImage = async (img: any, index: number) => {
        try {
          const res = await fetch(img.url, { cache: "force-cache" });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const blob = await res.blob();
          const ext = guessExt(img.url, res.headers.get("content-type"));

          let baseName = `imagem-${String(index + 1).padStart(2, "0")}`;
          if (img.alternateName && img.alternateName !== productName) {
            const cleanAlt = img.alternateName
              .replace(productName, "")
              .replace(/^[\s\-_]+|[\s\-_]+$/g, "")
              .replace(/[\s\-_]+/g, "-")
              .toLowerCase();
            if (cleanAlt) {
              baseName = `${baseName}-${cleanAlt}`;
            }
          }

          const filename = `${baseName}${ext}`;
          zip.file(filename, blob);
        } catch (err) {
          console.error(`Failed to download ${img.url}:`, err);
          failures.push(img.url);
        }
      };

      for (let i = 0; i < imagesToDownload.length; i += concurrency) {
        const batch = imagesToDownload.slice(i, i + concurrency);
        await Promise.all(
          batch.map((img, batchIndex) => downloadImage(img, i + batchIndex))
        );
      }

      if (zip.file.length === 0) {
        alert("Nenhuma imagem foi baixada com sucesso.");
        return;
      }

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${slug(productName)}-imagens.zip`;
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
      setIsDownloading(false);
    }
  }, [images, productName, productSku]);

  return (
    <button
      className={`${styles.downloadButton} ${
        isDownloading ? styles.downloading : ""
      } ${person ? "" : styles.disabled}`}
      onClick={downloadAllImages}
      disabled={isDownloading}
      title="Baixar todas as imagens"
    >
      {/* isDownloading */}
      {/* <Image {...DownloadIcon} alt="Download" width={16} height={16} /> */}
      {/* <span>{isDownloading ? "Baixando..." : "Baixar Imagens"}</span> */}
    </button>
  );
}
