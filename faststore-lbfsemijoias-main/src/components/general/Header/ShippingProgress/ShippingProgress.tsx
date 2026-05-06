import React from "react";
import { useCart } from "src/sdk/cart";
import styles from "./ShippingProgress.module.scss";
import Image from "next/image";
import cart from "./assets/cart.svg";

const ShippingProgress = () => {
  const { total: minicartValue } = useCart();

  const valueToGetFreeShipping = 1500;
  const differenceValue = valueToGetFreeShipping - minicartValue;
  const hasFreeShipping = minicartValue >= valueToGetFreeShipping;

  const progressPercentage = Math.min(
    (minicartValue / valueToGetFreeShipping) * 100,
    100
  );

  return (
    <div className={styles.shippingProgress}>
      <Image {...cart} alt="cart" width={22} height={15} />
      {hasFreeShipping ? (
        <span className={styles.freeShippingText}>
          Parabéns! Você ganhou <span>Frete Grátis!</span>
        </span>
      ) : (
        <div className={styles.progressContainer}>
          <span className={styles.progressText}>
            Faltam{" "}
            <strong>
              {differenceValue.toLocaleString("pt-br", {
                style: "currency",
                currency: "BRL",
              })}
            </strong>{" "}
            para o frete grátis
          </span>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ShippingProgress;
