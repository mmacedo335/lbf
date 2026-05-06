// import Image from "next/image";
import Link from "next/link";
import { FooterProps } from "../types";
import styles from "../Footer.module.scss";

const FooterSocial = ({ socials }: { socials: FooterProps["social"] }) => {
  const hasSocial = socials && socials?.length > 0;

  if (!hasSocial) return null;

  return (
    <div className={styles.footerSocial}>
      <div className={styles.footerSocialMedias}>
        <p>SIGA A LBF</p>
        <div className={styles.footerSocialMediasContent}>
          {socials?.map((social) => (
            <Link
              href={social?.link}
              key={social?.alt}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={social?.image}
                alt={social?.alt}
                height={34}
                width={34}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FooterSocial;
