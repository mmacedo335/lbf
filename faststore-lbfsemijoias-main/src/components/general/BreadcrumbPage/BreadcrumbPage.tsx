import Link from "next/link";
import styles from "./BreadcrumbPage.module.scss";

type Crumb = { label: string; href?: string };

export type BreadcrumbPageProps = {
  showHome?: boolean;
  homeLabel?: string;
  homeHref?: string;
  baseLabel?: string;
  baseHref?: string;
  extraCrumb?: Crumb | null;
  title?: string;
  divider?: string;
  ariaLabel?: string;
};

export default function BreadcrumbPage({
  showHome = true,
  homeLabel = "Home",
  homeHref = "/",

  baseLabel = "Área VIP",
  baseHref = "/area-vip",

  extraCrumb = null,

  divider = ">",
  ariaLabel = "Breadcrumb",
}: BreadcrumbPageProps) {
  const crumbs: Crumb[] = [];

  if (showHome) crumbs.push({ label: homeLabel, href: homeHref });
  crumbs.push({ label: baseLabel, href: baseHref });

  if (extraCrumb?.label) {
    crumbs.push({
      label: extraCrumb.label,
      href: extraCrumb.href,
    });
  }

  return (
    <div className={`${styles.breadcrumbPage}`}>
      <div className={`${styles.breadcrumbPageWrapper} container`}>
        <nav className={styles.breadcrumb} aria-label={ariaLabel}>
          <ol className={styles.list}>
            {crumbs.map((c, i) => {
              const isLast = i === crumbs.length - 1;
              return (
                <li key={`${c.label}-${i}`} className={styles.item}>
                  {c.href && !isLast ? (
                    <Link href={c.href} className={styles.link}>
                      {c.label}
                    </Link>
                  ) : (
                    <span className={styles.current}>{c.label}</span>
                  )}

                  {!isLast && (
                    <span className={styles.divider} aria-hidden>
                      {divider}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}
