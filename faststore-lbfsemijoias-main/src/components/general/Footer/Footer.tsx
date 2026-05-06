import FooterColumns from "./components/FooterColumns";
import FooterPayments from "./components/FooterPayments";
import styles from "./Footer.module.scss";
import { FooterProps } from "./types";
import FooterSecurity from "./components/FooterSecurity";
import FooterPartnerLogos from "./components/FooterPartnerLogos";
import { footerMock } from "./footerMock";

const Footer = ({ social, payment, security, columns, texts }: FooterProps) => {
  const safe = {
    social: social ?? footerMock.social,
    payment: payment ?? footerMock.payment,
    security: security ?? footerMock.security,
    columns:
      Array.isArray(columns) && columns.length ? columns : footerMock.columns,
    texts: Array.isArray(texts) ? texts : footerMock.texts,
  };

  const hasTexts = Array.isArray(safe.texts) && safe.texts.length > 0;

  return (
    <footer className={styles.footer} id="footer-page">
      <div className={styles.footerContainer}>
        <div className={styles.firstRow}>
          <FooterColumns columns={safe.columns} socials={safe.social} />
        </div>
        <div className={styles.secondRow}>
          <FooterPayments payments={safe.payment} />
          <FooterSecurity securitys={safe.security} />
        </div>
      </div>
      <div className={styles.finalRow}>
        <div className={styles.finalRowContent}>
          {hasTexts &&
            safe.texts.map((text) => (
              <p key={text} className={styles.finalRowLine}>
                {text}
              </p>
            ))}
          <FooterPartnerLogos />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
