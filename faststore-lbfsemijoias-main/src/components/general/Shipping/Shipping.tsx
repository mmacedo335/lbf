import React from "react";
import { useCart } from "src/sdk/cart";
import styles from "./Shipping.module.scss";
import Image from "next/image";
import cart from "./assets/cart.svg";
import cartProgress from "./assets/cartProgress.svg";

export default function Shipping() {
  const { total: minicartValue } = useCart();

  const valueToGetFreeShipping = 1500; // R$ 1.500 para frete grátis

  const differenceValue = valueToGetFreeShipping - minicartValue;

  const hasFreeShipping = minicartValue >= valueToGetFreeShipping;

  return (
    <div
      className={`${styles.shippingContainer} ${
        hasFreeShipping ? styles.freeShippingActive : ""
      }`}
    >
      <div className={styles.shippingContent}>
        {hasFreeShipping ? (
          <div className={styles.shippingContentItem}>
            <Image
              {...cartProgress}
              alt="cartProgress"
              width={22}
              height={15}
            />
            <p className={styles.freeShippingText}>
              Você ganhou <span>frete grátis!</span>
            </p>
          </div>
        ) : (
          <div className={styles.shippingContentItem}>
            <Image {...cart} alt="cart" width={22} height={15} />
            <p className={styles.shippingText}>
              Faltam{" "}
              <strong>
                {differenceValue.toLocaleString("pt-br", {
                  style: "currency",
                  currency: "BRL",
                })}
              </strong>{" "}
              para o frete grátis
            </p>
          </div>
        )}
        {!hasFreeShipping && (
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{
                width: `${Math.min(
                  (minicartValue / valueToGetFreeShipping) * 100,
                  100
                )}%`,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
