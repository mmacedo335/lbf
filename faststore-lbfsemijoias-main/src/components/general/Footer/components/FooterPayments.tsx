// import Image from "next/image";
import { FooterProps } from "../types";
import styles from "../Footer.module.scss";

const FooterPayments = ({ payments }: { payments: FooterProps["payment"] }) => {
  const hasPayment = payments && payments?.length > 0;

  if (!hasPayment) return null;

  return (
    <div className={styles.footerPayments}>
      <p>PAGAMENTO</p>
      <div className={styles.footerPaymentsCards}>
        {payments?.map((payment,index) => (
          // <Image
          //   src={payment?.image}
          //   alt={payment?.alt}
          //   key={payment?.alt}
          //   height={payment?.height}
          //   width={payment?.width}
          // />
          <img   width={payment.width} height={payment.height} src={payment.image} key={`${payment.alt ?? ''}-${index}`}/>
        ))}
      </div>
    </div>
  );
};

export default FooterPayments;
