"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaOptionsType } from "embla-carousel";
import styles from "./VipCollectionsShowcase.module.scss";
import VipGuard from "../VipGuard";

export type VipTile = {
  title: string;
  button: string;
  href: string;
  image: string;
};

export interface VipCollectionsShowcaseProps {
  descriptionHtml?: string;
  sectionTitle?: string;
  yearOptions?: string[];
  selectedYear?: string;
  onYearChange?: (year: string) => void;
  tiles?: VipTile[];
  loop?: boolean;
  dragFree?: boolean;
  prefetch?: boolean;
  showDotsOnMobile?: boolean;
}

export function useIsMobile(breakpoint = 1024) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(`(max-width:${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [breakpoint]);
  return isMobile;
}

const DEFAULT_TILES: VipTile[] = [
  {
    title: "Coleção Alto Inverno ‘25",
    button: "VER COLEÇÃO",
    href: "/area-vip/alto-inverno-25",
    image:
      "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-01.png",
  },
  {
    title: "Coleção Golden Vibes",
    button: "VER COLEÇÃO",
    href: "/area-vip/golden-vibes",
    image:
      "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
  },
  {
    title: "Essenciais Minimalistas",
    button: "VER COLEÇÃO",
    href: "/area-vip/essenciais-minimalistas",
    image:
      "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-03.png",
  },
  {
    title: "Tendências da Semana",
    button: "VER COLEÇÃO",
    href: "/area-vip/tendencias",
    image:
      "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
  },
];

export default function VipCollectionsShowcase({
  descriptionHtml = `Aqui você encontra fotos em alta resolução, vídeos e catálogos digitais prontos para baixar e aplicar como quiser. Um espaço criado para você, cliente cadastrada, ter sempre em mãos materiais que valorizam o seu negócio.
<strong>Baixe, compartilhe e leve a LBF para inspirar ainda mais a sua marca.</strong>`,
  sectionTitle = "CONHEÇA NOSSAS COLEÇÕES",
  yearOptions = ["2025", "2024", "2023"],
  selectedYear,
  onYearChange,
  tiles = DEFAULT_TILES,
  loop = false,
  dragFree = false,
  prefetch = false,
  showDotsOnMobile = true,
}: VipCollectionsShowcaseProps) {
  const isMobile = useIsMobile(1024);

  const [internalYear, setInternalYear] = useState<string>(
    yearOptions[0] ?? ""
  );
  const year = selectedYear ?? internalYear;

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const y = e.target.value;
    onYearChange?.(y);
    setInternalYear(y);
  };

  const emblaOptions: EmblaOptionsType = useMemo(() => {
    const align: EmblaOptionsType["align"] = isMobile ? "center" : "start";
    const containScroll: EmblaOptionsType["containScroll"] = "trimSnaps";
    return {
      align,
      containScroll,
      slidesToScroll: isMobile ? 1 : 4,
      loop: isMobile ? true : !!loop,
      dragFree: isMobile ? !!dragFree : false,
      startIndex: 0,
    };
  }, [isMobile, loop, dragFree]);

  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);

  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [prevDisabled, setPrevDisabled] = useState<boolean>(true);
  const [nextDisabled, setNextDisabled] = useState<boolean>(true);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const syncEmbla = useCallback(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevDisabled(!emblaApi.canScrollPrev());
    setNextDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    emblaApi?.reInit(emblaOptions);
  }, [emblaApi, emblaOptions]);

  useEffect(() => {
    if (!emblaApi) return;
    syncEmbla();
    emblaApi.on("select", syncEmbla);
    emblaApi.on("reInit", syncEmbla);
    emblaApi.on?.("resize", syncEmbla);
  }, [emblaApi, syncEmbla]);

  const visibleTiles = useMemo(() => tiles, [tiles]);

  return (
    <VipGuard>
      <section
        className={`${styles.wrapper} container`}
        data-fs-section="VipCollectionsShowcase"
      >
        {descriptionHtml && (
          <div
            className={styles.description}
            dangerouslySetInnerHTML={{ __html: descriptionHtml }}
          />
        )}

        <div className={styles.headerRow}>
          <h3 className={styles.h3}>
            {isMobile ? "NOSSAS COLEÇÕES" : sectionTitle}
          </h3>

          <label className={styles.selectWrap}>
            <select
              className={styles.select}
              value={year}
              onChange={handleYearChange}
              aria-label="Selecionar ano"
            >
              {yearOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <span className={styles.caret} aria-hidden />
          </label>
        </div>

        <div className={styles.viewportContent}>
          <div className={styles.viewport} ref={emblaRef}>
            <div className={styles.container}>
              {visibleTiles?.map((item) => (
                <div
                  className={styles.slide}
                  key={`${item.title}-${item.href}`}
                >
                  <article className={styles.card}>
                    <div className={styles.cardBg}>
                      <img src={item.image} alt="" loading="lazy" />
                    </div>
                    <h4 className={styles.cardTitle}>{item.title}</h4>
                    <Link
                      href={item.href}
                      className={styles.btn}
                      prefetch={prefetch}
                    >
                      {item.button}
                    </Link>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {!isMobile && (
            <>
              <button
                className={`${styles.arrow} ${styles.arrowLeft}`}
                onClick={scrollPrev}
                disabled={prevDisabled}
                aria-label="Anterior"
              />
              <button
                className={`${styles.arrow} ${styles.arrowRight}`}
                onClick={scrollNext}
                disabled={nextDisabled}
                aria-label="Próximo"
              />
            </>
          )}
        </div>

        <div className={styles.dots}>
          {scrollSnaps.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${
                i === selectedIndex ? styles.isSelected : ""
              }`}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Ir para slide ${i + 1}`}
            />
          ))}
        </div>
      </section>
    </VipGuard>
  );
}
