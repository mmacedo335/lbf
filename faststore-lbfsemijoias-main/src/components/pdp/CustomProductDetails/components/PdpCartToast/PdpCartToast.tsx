import React, { useEffect, useState } from "react";
import Image from "next/image";
import Cart from "./assets/Cart.svg";
import styles from "./PdpCartToast.module.scss";
import Bag from "./assets/Bag.svg";

interface PdpCartToastProps {
  quantity: number;
  isVisible: boolean;
  onHide: () => void;
}

const PdpCartToast: React.FC<PdpCartToastProps> = ({
  quantity,
  isVisible,
  onHide,
}) => {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!shouldRender || quantity === 0) return null;

  return (
    <div
      className={`${styles.pdpCartToast} ${
        isVisible ? styles.visible : styles.hidden
      }`}
    >
      <div className={styles.cartIcon}>
        <Image {...Bag} alt="Bag" width={22} height={24} />
      </div>
      <div className={styles.quantity}>{quantity}</div>
    </div>
  );
};

export default PdpCartToast;
