import React, { useEffect } from "react";
import styles from "./ShippingModal.module.scss";
import { formatPrice } from "../../../utils/formatPrice";

interface ShippingModalProps {
  isOpen: boolean;
  onClose: () => void;
  shippingOptions: Array<{
    carrier: string;
    price: number;
    shippingEstimate: string;
  }>;
}

const ShippingModal: React.FC<ShippingModalProps> = ({
  isOpen,
  onClose,
  shippingOptions,
}) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          ×
        </button>

        <div className={styles.content}>
          <h2 className={styles.title}>FRETE E PRAZO</h2>

          <div className={styles.shippingOptions}>
            {shippingOptions?.map((shipping) => (
              <div key={shipping.carrier} className={styles.shippingItem}>
                <div className={styles.shippingItemContent}>
                  <div className={styles.shippingItemContentText}>
                    <p className={styles.shippingItemTitle}>
                      {shipping.carrier}
                    </p>
                    <p className={styles.days}>
                      Receba em até{" "}
                      {shipping.shippingEstimate.replace("bd", "")} dias úteis
                    </p>
                  </div>
                  <p className={styles.priceItem}>
                    {Number(shipping.price) === 0 ? (
                      <p>Grátis</p>
                    ) : (
                      formatPrice(Number(shipping.price))
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingModal;
