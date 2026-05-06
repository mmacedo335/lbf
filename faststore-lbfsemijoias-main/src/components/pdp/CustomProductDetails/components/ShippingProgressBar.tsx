import { useCart } from "src/sdk/cart";
import { useEffect, useState } from "react";

const ShippingProgressBar = () => {
  const { total, totalItems } = useCart();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (total > 0) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [totalItems]);

  const valueToGetFreeShippment = 650;
  const minicartValue = total;

  const diferenceValue = valueToGetFreeShippment - minicartValue;

  const percentageToGetFreeShippment = `${
    (minicartValue * 100) / valueToGetFreeShippment > 100
      ? 100
      : (minicartValue * 100) / valueToGetFreeShippment
  }%`;
  return (
    <>
      {show && (
        <section data-fs-shipping-progress-bar>
          <div data-fs-shipping-progress-bar__progressBar>
            <div
              data-fs-shipping-progress-bar__progressBar-complete
              style={{ width: percentageToGetFreeShippment }}
            />
          </div>
          <div data-fs-shipping-progress-bar__texts>
            <p data-fs-shipping-progress-bar__texts-title>
              {diferenceValue > 0
                ? "FALTA POUCO!"
                : "PARABÉNS, VOCÊ GANHOU FRETE GRÁTIS!"}
            </p>
            {diferenceValue > 0 && (
              <p data-fs-shipping-progress-bar__texts-text>
                Faltam{" "}
                {diferenceValue.toLocaleString("pt-br", {
                  style: "currency",
                  currency: "BRL",
                })}{" "}
                para você ganhar frete grátis
              </p>
            )}
          </div>
        </section>
      )}
    </>
  );
};

export default ShippingProgressBar;
