import Link from "next/link";
import styles from "./PartnershipCall.module.scss";

export type PartnershipCallProps = {
  titleHtml?: string;
  desktopImage?: string;
  mobileImage?: string;
  alt?: string;
  buttonLabel?: string;
  buttonHref?: string;
  prefetch?: boolean;
  ariaLabel?: string;
  color?: string;
  buttonBackgroundColor?: string;
};

const PartnershipCall = ({
  titleHtml = "Uma <strong>parceria duradoura</strong> começa com uma boa conversa.",
  desktopImage = "https://lbfsemijoias.vtexassets.com/arquivos/lbf-partnership-call-mock-01.png",
  mobileImage = "https://lbfsemijoias.vtexassets.com/arquivos/lbf-partnership-call-mobile.png",
  alt = "Parceria LBF",
  buttonLabel = "FALE COM UMA CONSULTORA AGORA",
  buttonHref = "/",
  prefetch = false,
  ariaLabel = "Chamada para parceria",
  color = "#fff",
  buttonBackgroundColor= "transparent",
}: PartnershipCallProps) => {
  return (
    <section
      className={styles.wrapper}
      aria-label={ariaLabel}
      data-fs-section="PartnershipCall"
    >
      <div className={styles.imageWrapper}>
        <div className={styles.imageWrapperContent}>
          <picture>
            <source media="(max-width: 1023px)" srcSet={mobileImage} />
            <source media="(min-width: 1024px)" srcSet={desktopImage} />
            <img src={desktopImage} alt={alt} className={styles.image} />
          </picture>
        </div>

        <div className={styles.overlay}>
          <div className={styles.content}>
            <h3
              className={styles.title}
              dangerouslySetInnerHTML={{ __html: titleHtml }}
              style={{
                color: color ? `${color}` : "#FFF",
              }}
            />
            <Link
              href={buttonHref}
              className={styles.link}
              prefetch={prefetch}
              style={{
                color: color ? `${color}` : "#FFF",
                borderColor:color? `${color}` :  "#FFF"
              }}
            >
                <div
                className={styles.button}
                style={{
                  color: "inherit",
                  borderColor: "inherit",
                  backgroundColor: "transparent",
                  transition: "background-color 200ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                  buttonBackgroundColor ?? "#000";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
                >
                {buttonLabel}
                </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

PartnershipCall.displayName = "PartnershipCall";
export default PartnershipCall;
