import Link from "next/link";
import styles from "./VipBreadcrumb.module.scss";

type Crumb = { label: string; href?: string };

export type VipBreadcrumbProps = {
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

export default function VipBreadcrumb({
  showHome = true,
  homeLabel = "Home",
  homeHref = "/",

  baseLabel = "Área VIP",
  baseHref = "/area-vip",

  extraCrumb = null,

  title = "",
  divider = "",
  ariaLabel = "Breadcrumb",
}: VipBreadcrumbProps) {
  const crumbs: Crumb[] = [];

  if (showHome) crumbs.push({ label: homeLabel, href: homeHref });
  crumbs.push({ label: baseLabel, href: baseHref });

  if (extraCrumb?.label) {
    crumbs.push({
      label: extraCrumb.label,
      href: extraCrumb.href,
    });
  }

  const h2 = title || extraCrumb?.label || baseLabel;

  return (
    <div className={`${styles.vipBreadcrumb}`}>
      <div className={`${styles.vipBreadcrumbWrapper} container`}>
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

      {h2 && <h2 className={styles.title}>{h2}</h2>}
    </div>
  );
}
