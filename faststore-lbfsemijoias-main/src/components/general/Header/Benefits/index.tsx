import { useEffect, useState } from "react";
import { useCart } from "src/sdk/cart";
import { useSession } from "src/sdk/session";
import styles from "./Benefits.module.scss";
import ShippingProgress from "../ShippingProgress/ShippingProgress";

export type BenefitItem = {
  text: string;
  url?: string;
};

export interface BenefitsProps {
  ariaLabel?: string;
  benefits?: BenefitItem[];
  rotateMs?: number;
  url?: string;
  text?: string;
}

const defaultBenefits: BenefitItem[] = [
  { text: "<strong>10% OFF NO PIX</strong>" },
  {
    text: "<strong>FRETE GRÁTIS</strong> EM COMPRAS ACIMA DE R$ 1500",
  },
  {
    text: "cupom de primeira compra <strong>100NAPRIMEIRA</strong> ",
  },
];

export default function Benefits({
  ariaLabel = "Informações de frete",
  benefits = defaultBenefits,
  rotateMs = 4000,
}: BenefitsProps) {
  const [current, setCurrent] = useState(0);
  const { totalItems } = useCart();
  const { person } = useSession();
  const count = benefits.length;

  useEffect(() => {
    if (count <= 1) return;
    const id = setInterval(() => {
      setCurrent((i) => (i + 1) % count);
    }, rotateMs);
    return () => clearInterval(id);
  }, [count, rotateMs]);

  const renderItem = (b: BenefitItem) => {
    const content = (
      <span
        className={styles.text}
        dangerouslySetInnerHTML={{ __html: b.text }}
      />
    );
    return b.url ? (
      <a href={b.url} className={styles.link}>
        {content}
      </a>
    ) : (
      content
    );
  };

  return (
    <div className={styles.topbar} role="region" aria-label={ariaLabel}>
      <div className={styles.inner}>
        <div className={styles.mobile}>
          <div className={styles.slide} key={current} aria-live="polite">
            {renderItem(benefits[current])}
          </div>
        </div>

        <div className={styles.desktop}>
          <p className={styles.leftText}>{renderItem(benefits[0])}</p>

          <span className={styles.divider} aria-hidden="true" />

          {count > 1 && (
            <div className={styles.rightText}>
              <ShippingProgress />
            </div>
          )}

          <span className={styles.divider} aria-hidden="true" />

          <p className={styles.rightTextCupon}>
            cupom de primeira compra <span>100NAPRIMEIRA</span>
          </p>
        </div>
      </div>
    </div>
  );
}
