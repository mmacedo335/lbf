import { useState } from "react";
import Link from "next/link";
import { FooterProps } from "../types";
import styles from "../Footer.module.scss";
import FooterSocial from "./FooterSocial";

const parseTextFromCMS = (text: string): { text: string; isHtml: boolean } => {
  try {
    if (text.startsWith("{") && text.includes("blocks")) {
      const parsed = JSON.parse(text);
      if (parsed.blocks && parsed.blocks[0] && parsed.blocks[0].text) {
        return { text: parsed.blocks[0].text, isHtml: false };
      }
    }
    return { text, isHtml: true };
  } catch (error) {
    return { text, isHtml: true };
  }
};

type Props = {
  columns: FooterProps["columns"];
  socials: FooterProps["social"];
};

const FooterColumns = ({ columns, socials }: Props) => {
  const hasColumns = columns && columns.length > 0;
  if (!hasColumns) return null;

  const [open, setOpen] = useState<Record<number, boolean>>({});

  const toggle = (idx: number) =>
    setOpen((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className={styles.footerColumns}>
      <div className={styles.footerSocialInsideMobile}>
        <FooterSocial socials={socials} />
      </div>
      {columns.map((column, index) => {
        const isOpen = !!open[index];
        return (
          <div key={column.title} className={styles.footerColumnsContainer}>
            <button
              type="button"
              className={styles.footerColumnHeader}
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              aria-controls={`footer-col-panel-${index}`}
            >
              <h3 className={styles.footerColumnTitle}>{column.title}</h3>

              <span
                className={styles.footerColumnArrow}
                data-open={isOpen ? "true" : "false"}
                aria-hidden="true"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            <div
              id={`footer-col-panel-${index}`}
              className={styles.footerColumnPanel}
              data-open={isOpen ? "true" : "false"}
            >
              <div className={styles.footerColumnLinks}>
                {column.links.map((link) => {
                  if (link.href && link.href.length > 0) {
                    return (
                      <Link
                        href={link.href}
                        key={link.text}
                        className={styles.footerColumnLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span
                          dangerouslySetInnerHTML={{
                            __html: parseTextFromCMS(link.text).text,
                          }}
                        />
                      </Link>
                    );
                  }

                  return (
                    <p
                      key={link.text}
                      className={styles.footerColumnItem}
                      dangerouslySetInnerHTML={{
                        __html: parseTextFromCMS(link.text).text,
                      }}
                    />
                  );
                })}
              </div>

              {index === 0 && socials && socials.length > 0 && (
                <div className={styles.footerSocialInside}>
                  <FooterSocial socials={socials} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FooterColumns;
