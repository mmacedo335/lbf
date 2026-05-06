import Link from "next/link";
import styles from "./PartnershipCallContact.module.scss";
import Phone from "./assets/Phone.svg";
import Time from "./assets/Time.svg";
import Insta from "./assets/Insta.svg";
import Submit from "./assets/Submit.svg";

import Image from "next/image";

export type PartnershipCallContactProps = {
  titleHtml?: string;
  desktopImage?: string;
  mobileImage?: string;
  alt?: string;
  buttonLabel?: string;
  buttonHref?: string;
  prefetch?: boolean;
  ariaLabel?: string;
};

const PartnershipCallContact = ({
  titleHtml = "FALE COM A GENTE E ENCONTRE O QUE PROCURA!",
  desktopImage = "https://lbfsemijoias.vtexassets.com/arquivos/lbf-partnership-call-contact.png",
  mobileImage = "https://lbfsemijoias.vtexassets.com/arquivos/lbf-partnership-call-contact.png",
  alt = "Parceria LBF",
  buttonLabel = "OU PREENCHA NOSSO FORMULÁRIO DE CONTATO",
  buttonHref = "/empreenda",
  prefetch = false,
  ariaLabel = "Chamada para contato",
}: PartnershipCallContactProps) => {
  return (
    <section
      className={styles.wrapper}
      aria-label={ariaLabel}
      data-fs-section="PartnershipCallContact"
    >
      <div className={styles.imageWrapper}>
        <div className={styles.overlay}>
          <div className={styles.content}>
            <h3
              className={styles.title}
              dangerouslySetInnerHTML={{ __html: titleHtml }}
              
            />
            <p className={styles.description}>ENTRE EM CONTATO:</p>
            <ul className={styles.items}>
              <li className={styles.item}>
                <Image {...Phone} alt="Icon Phone" />
                <span>(11) 95652-4483</span>
              </li>
              <li className={styles.item}>
                <Image {...Time} alt="Icon Time" />

                <span>
                  Segunda à Sexta: <br /> 8:00 às 18:00
                </span>
              </li>
              <li className={styles.item}>
                <Image {...Insta} alt="Icon Insta" />

                <span>
                  ecommerce <br /> @lbfjoias.com.br
                </span>
              </li>
            </ul>
            <Link href={buttonHref} className={styles.link} prefetch={prefetch}>
              <div className={styles.button}>
                <Image {...Submit} alt="Icon Submit" />
                {buttonLabel}
              </div>
            </Link>
          </div>
        </div>

        <div className={styles.imageWrapperContent}>
          <picture>
            <source media="(max-width: 1023px)" srcSet={mobileImage} />
            <source media="(min-width: 1024px)" srcSet={desktopImage} />
            <img src={desktopImage} alt={alt} className={styles.image} />
          </picture>
        </div>
      </div>
    </section>
  );
};

PartnershipCallContact.displayName = "PartnershipCallContact";
export default PartnershipCallContact;
