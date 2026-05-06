// import Image from "next/image";
import styles from "../Footer.module.scss";
import Link from "next/link";

const FooterPartnerLogos = () => {
  return (
    <div className={styles.footerPartnerLogos}>
      <Link href={"https://agenciafg.com.br/"} target="_blank" rel="noreferrer">
        {/* <Image
          src="https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-logo-agency-fg.svg"
          alt="Agencia FG Logo"
          height={22}
          width={77}
          /> */}
        <img 
          src="https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-logo-agency-fg.svg"
          alt="Agencia FG Logo"
          height={22}
          width={77}
        
        />
      </Link>

      <Link href={"https://vtex.com/"} target="_blank" rel="noreferrer">
        <img
          src="https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-logo-vtex.svg"
          alt="VTEX Logo"
          height={19}
          width={53}
        />
      </Link>
    </div>
  );
};

export default FooterPartnerLogos;
