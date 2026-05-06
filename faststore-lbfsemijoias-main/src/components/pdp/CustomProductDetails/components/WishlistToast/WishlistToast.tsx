import React, { useState, useEffect } from "react";
import styles from "./WishlistToast.module.scss";

interface WishlistToastProps {
  productRef: React.RefObject<HTMLDivElement>;
}

const WishlistToast = ({ productRef }: WishlistToastProps) => {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const updatePosition = () => {
      setPosition(window.scrollY - 60);
    };

    window.addEventListener("scroll", updatePosition);
    window.addEventListener("resize", updatePosition);

    updatePosition();

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, [productRef]);

  return (
    <div
      className={styles.wishListToast}
      style={{
        position: "absolute",
        top: `${position}px`,
      }}
    >
      Você precisa fazer login antes de adicioná-lo à lista de desejos.
    </div>
  );
};

export default WishlistToast;
