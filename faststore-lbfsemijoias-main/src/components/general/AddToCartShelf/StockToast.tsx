import React, { useEffect, useState } from "react";
import styles from "./StockToast.module.scss";

interface StockToastProps {
  isVisible: boolean;
  onHide: () => void;
  message?: string;
}

const StockToast: React.FC<StockToastProps> = ({
  isVisible,
  onHide,
  message = "Este item não possui mais estoque disponível",
}) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onHide();
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onHide]);

  if (!isVisible) return null;

  return (
    <div
      className={`${styles.stockToast} ${
        isVisible ? styles.visible : styles.hidden
      }`}
    >
      <div className={styles.message}>{message}</div>
    </div>
  );
};

export default StockToast;
