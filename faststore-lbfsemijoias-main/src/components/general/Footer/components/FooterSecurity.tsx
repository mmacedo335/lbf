// import Image from "next/image";
import styles from "../Footer.module.scss";
import { FooterProps } from "../types";
import Link from "next/link";

const FooterSecurity = ({
  securitys,
}: {
  securitys: FooterProps["security"];
}) => {
  const hasSecurity = securitys && securitys?.length > 0;

  if (!hasSecurity) return null;

  return (
    <div className={styles.footerSecurity}>
      <p>SEGURANÇA</p>
      <div className={styles.footerSecurityCards}>
        {securitys?.map((item) => (
          <Link
            href={item.link}
            key={item.alt}
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={item?.image}
              alt={item?.alt}
              key={item?.alt}
              height={item?.height}
              width={item?.width}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FooterSecurity;
