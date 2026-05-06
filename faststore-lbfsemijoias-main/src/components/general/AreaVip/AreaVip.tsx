import { useRouter } from "next/router";
import styles from "./AreaVip.module.scss";
import VipCollectionsShowcase, {
  useIsMobile,
  VipTile,
} from "../VipCollectionsShowcase/VipCollectionsShowcase";
import VipCollectionDetail, {
  VipCollectionDetailProps,
} from "../VipCollectionDetail/VipCollectionDetail";
import VipGuard from "../VipGuard";

export interface AreaVipProps {
  descriptionHtml?: string;
  sectionTitle?: string;
  yearOptions?: string[];
  tiles?: (VipTile & { slug: string })[];

  collections?: (VipCollectionDetailProps & { slug: string })[];

  breadcrumbHomeLabel?: string;
  breadcrumbVipLabel?: string;
}

export default function AreaVip({
  descriptionHtml,
  sectionTitle = "CONHEÇA NOSSAS COLEÇÕES",
  yearOptions = ["2025", "2024", "2023"],
  tiles = [],
  collections = [],
  breadcrumbHomeLabel = "Home",
  breadcrumbVipLabel = "Área VIP",
}: AreaVipProps) {
  const isMobile = useIsMobile(1024);

  const router = useRouter();
  const basePath = (router.asPath.split("?")[0] || "/area-vip").replace(
    /\/+$/,
    ""
  );
  const slug = (router.query.slug as string) || "";

  const active = slug ? collections.find((c) => c.slug === slug) : undefined;

  const Breadcrumb = () => (
    <nav className={`${styles.breadcrumb} container`} aria-label="breadcrumb">
      <ol>
        <li>
          <a href="/">{breadcrumbHomeLabel}</a>
          <span className={styles.divider} aria-hidden>
            ›
          </span>
        </li>
        <li className={!active ? styles.current : undefined}>
          {!active ? (
            <span>{breadcrumbVipLabel}</span>
          ) : (
            <>
              <a href={basePath}>{breadcrumbVipLabel}</a>
              <span className={styles.divider} aria-hidden>
                ›
              </span>
            </>
          )}
        </li>
        {active && (
          <li className={styles.current}>
            <span>{active.collectionTitle}</span>
          </li>
        )}
      </ol>
    </nav>
  );

  if (active) {
    return (
      <VipGuard>
        <section className="layout__section">
          <Breadcrumb />
          <VipCollectionDetail
            {...active}
            breadcrumbBaseHref={basePath}
            breadcrumbAreaLabel={breadcrumbVipLabel}
          />
        </section>
      </VipGuard>
    );
  }

  return (
    <VipGuard>
      <section className="layout__section">
        <Breadcrumb />
        <VipCollectionsShowcase
          descriptionHtml={descriptionHtml}
          sectionTitle={isMobile ? "NOSSAS COLEÇÕES" : sectionTitle}
          yearOptions={yearOptions}
          tiles={tiles.map((t) => ({
            title: t.title,
            button: t.button,
            image: t.image,
            href: `${basePath}?slug=${encodeURIComponent(t.slug)}`,
          }))}
          loop={false}
          dragFree={false}
          prefetch={false}
          showDotsOnMobile
        />
      </section>
    </VipGuard>
  );
}
