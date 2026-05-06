import React, { useEffect, useState } from "react";
import Image from "next/image";
import Bag from "./assets/Bag.svg";
import styles from "./CartToast.module.scss";

interface CartToastProps {
  quantity: number;
  isVisible: boolean;
  onHide: () => void;
}

const CartToast: React.FC<CartToastProps> = ({
  quantity,
  isVisible,
  onHide,
}) => {
  if (!isVisible || quantity === 0) return null;

  return (
    <div
      className={`${styles.cartToast} ${
        isVisible ? styles.visible : styles.hidden
      }`}
    >
      <div className={styles.cartIcon}>
        <Image {...Bag} alt="Bag" width={15} height={17} />
      </div>
      <div className={styles.quantity}>{quantity}</div>
    </div>
  );
};

export default CartToast;
