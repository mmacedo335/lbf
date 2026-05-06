import { usePDP } from "@faststore/core";
import { vtexPriceFormatter } from "../../../../utils/vtexPriceFormatter";
import style from "./ProductInstallments.module.scss";
import { useEffect, useState } from "react";

interface Installment {
  installmentNumber: number;
  installmentValue: number;
  installmentInterest: number;
}

const ProductInstallments = () => {
  const { data } = usePDP();
  const [loading, setLoading] = useState(true);
  const [pixValue, setPixValue] = useState<number | null>(null);
  const [bestOffer, setBestOffer] = useState<Installment | null>(null);
  const [hasFetchedPix, setHasFetchedPix] = useState(false);

  useEffect(() => {
    if (data?.product) {
      findBestInstallment();

      if (!hasFetchedPix) {
        fetchPixPayment();
      }
    }
  }, [data?.product, hasFetchedPix]);

  const findBestInstallment = () => {
    const installments = data?.product?.availableInstallments || [];
    const best = installments.reduce(
      (prev: Installment, current: Installment) => {
        if (
          current.installmentInterest === 0 &&
          (!prev || current.installmentNumber > prev.installmentNumber)
        ) {
          return current;
        }
        return prev;
      },
      null
    );
    setBestOffer(best);
  };

  const fetchPixPayment = async () => {
    if (!data?.product?.id) return;

    setHasFetchedPix(true);

    const params = {
      items: [{ id: data.product.id, quantity: 1, seller: 1 }],
      paymentData: { payments: [{ paymentSystem: "123" }] },
      country: "BRA",
    };

    try {
      const response = await fetch("/api/checkout/pub/orderForms/simulation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error("Erro ao simular o pagamento");
      }

      const result = await response.json();
      const pixPayment = result.paymentData?.installmentOptions?.find(
        (payment: { paymentName: string }) => payment.paymentName === "Pix"
      );

      setPixValue(pixPayment?.installments?.[0]?.value ?? 0);
    } catch (error) {
      console.error("Erro ao obter o valor do Pix", error);
    } finally {
      setLoading(false);
    }
  };

  if (!bestOffer || pixValue === null) return null;

  return (
    <div className={style.bestInterest}>
      {bestOffer.installmentInterest === 0 && (
        <p data-fs-best-interest>
          <span>{`${bestOffer.installmentNumber}x `}</span>
          de
          <span data-fs-best-interest-value>{` ${vtexPriceFormatter(
            bestOffer.installmentValue
          )} `}</span>
          <span>sem juros</span>
          {!loading ? (
            <div>
              {/* <span>{` ou `}</span>
              <span>{`${vtexPriceFormatter(pixValue / 100)} `}</span>
              <span>no Pix</span> */}
            </div>
          ) : (
            <p>Carregando...</p>
          )}
        </p>
      )}
    </div>
  );
};

export default ProductInstallments;
