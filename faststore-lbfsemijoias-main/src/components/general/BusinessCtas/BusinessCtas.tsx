import Link from "next/link";
import styles from "./BusinessCtas.module.scss";

type Card = {
  title: string;
  button: string;
  link: string;
};

export interface BusinessCtasProps {
  ariaLabel?: string;
  cards?: Card[];
  prefetch?: boolean;
  columns?: number;
}

const defaultCards: Card[] = [
  {
    title: "DESEJA COMEÇAR SEU NEGÓCIO?",
    button: "CADASTRE-SE E COMPRE",
    link: "/empreenda#empreenda-form",
  },
  {
    title: "JÁ EMPREENDE COM A LBF?",
    button: "REABASTEÇA SUA VITRINE",
    link: "/lancamentos",
  },
  {
    title: "QUER VENDER AINDA MAIS?",
    button: "ACESSE A ÁREA VIP",
    link: "/area-vip",
  },
];

const BusinessCtas = ({
  ariaLabel = "Ações para o negócio",
  cards = defaultCards,
  prefetch = false,
  columns = 3,
}: BusinessCtasProps) => {
  return (
    <section
      className={styles.ctas}
      aria-label={ariaLabel}
      style={{ ["--cols" as any]: columns, gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      data-fs-section="BusinessCtas" 
    >
      {cards?.map((item, index) => (
        <div key={item.title} className={styles.card}>
          <h3 className={styles.title}>{item.title}</h3>
          <Link
            href={item.link}
            className={styles.btn}
            prefetch={prefetch}
          >
            {item.button}
          </Link>
        </div>
      ))}
    </section>
  );
};

BusinessCtas.displayName = "BusinessCtas";
export default BusinessCtas;
