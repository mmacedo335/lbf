import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";
import styles from "./HeroTiles.module.scss";

export type HeroTile = {
  title: string;
  button: string;
  href: string;
  bg: string;
};

export interface HeroTilesProps {
  ariaLabel?: string;
  tiles?: HeroTile[];
  loop?: boolean;
  dragFree?: boolean;
  showDotsOnMobile?: boolean;
  prefetch?: boolean;
}

const defaultTiles: HeroTile[] = [
  {
    title: "Invista no seu sonho. Empreenda com a LBF",
    button: "SAIBA COMO",
    href: "/",
    bg: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-01.png",
  },
  {
    title: "Descubra a beleza das joias LBF de perto",
    button: "VISITE-NOS",
    href: "/",
    bg: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
  },
  {
    title: "A LBF faz parte de muitas jornadas, conheça algumas delas",
    button: "DEPOIMENTOS",
    href: "/",
    bg: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-03.png",
  },
];

function useIsMobile(breakpoint = 1024) {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [breakpoint]);

  return isMobile;
}

const HeroTiles = ({
  ariaLabel = "Destaques LBF",
  tiles = defaultTiles,
  loop = false,
  dragFree = false,
  showDotsOnMobile = true,
  prefetch = false,
}: HeroTilesProps) => {
  const isMobile = useIsMobile(1024);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
    dragFree,
    loop,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isMobile) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, isMobile, onSelect]);

  useEffect(() => {
    if (emblaApi && !isMobile) {
      emblaApi.destroy();
    }
  }, [emblaApi, isMobile]);

  return (
    <section
      className={styles.wrapper}
      aria-label={ariaLabel}
      data-fs-section="HeroTiles"
    >
      <div className={styles.viewport} ref={isMobile ? emblaRef : undefined}>
        <div className={styles.container}>
          {tiles?.map((item) => (
            <div className={styles.slide} key={item.title}>
              <div className={styles.card}>
                <div
                  className={styles.cardBg}
                  style={{ backgroundImage: `url("${item.bg}")` }}
                  aria-hidden="true"
                />
                <h3 className={styles.title}>{item.title}</h3>
                <Link
                  href={item.href}
                  className={styles.btn}
                  prefetch={prefetch}
                >
                  {item.button}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isMobile && showDotsOnMobile && (
        <div className={styles.dots}>
          {scrollSnaps?.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === selectedIndex ? styles.isSelected : ""
                }`}
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

HeroTiles.displayName = "HeroTiles";
export default HeroTiles;