import { ShippingSimulationProps as UIShippingSimulationProps } from "@faststore/ui";
import { ShippingSimulation as UIShippingSimulation } from "@faststore/ui";

import { useShippingSimulation } from "src/sdk/shipping/useShippingSimulation";

import { FormEvent, useState, useEffect } from "react";

import styles from "./ShippingSimulation.module.scss";
import CepInput from "../../CepMask/CepMask";
import { formatPrice } from "../../../utils/formatPrice";
import ShippingModal from "./ShippingModal";

type ShippingSimulationOptionalProps =
  | "title"
  | "formatter"
  | "inputLabel"
  | "optionsLabel"
  | "idkPostalCodeLinkProps";

interface ShippingSimulationProps
  extends Pick<UIShippingSimulationProps, ShippingSimulationOptionalProps> {
  productShippingInfo: {
    id: string;
    quantity: number;
    seller: string;
  };
}

export default function ShippingSimulation({
  productShippingInfo,
  formatter,
  inputLabel,
  title,
  idkPostalCodeLinkProps,
  ...otherProps
}: ShippingSimulationProps) {
  const { shippingSimulation, handleSubmit, handleOnInput, input } =
    useShippingSimulation(productShippingInfo);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasConsulted, setHasConsulted] = useState(false);

  const rawOptions = shippingSimulation?.logisticsInfo?.[0]?.slas ?? [];

  const processedOptions = rawOptions.reduce((acc: any[], shipping: any) => {
    const isRetira = shipping.carrier.toLowerCase().includes("retira");

    if (isRetira) {
      const hasRetira = acc.some((item) =>
        item.carrier.toLowerCase().includes("retira")
      );
      if (!hasRetira) {
        acc.push({
          ...shipping,
          carrier: "Retira",
        });
      }
    } else {
      acc.push(shipping);
    }

    return acc;
  }, []);

  const handleSubmitWithModal = () => {
    handleSubmit();
    setHasConsulted(true);
  };

  // Abre o modal automaticamente quando há resultados de frete e foi consultado
  useEffect(() => {
    if (processedOptions?.length >= 1 && input.postalCode && hasConsulted) {
      setIsModalOpen(true);
      setHasConsulted(false); // Reset para evitar reabertura
    }
  }, [processedOptions, input.postalCode, hasConsulted]);

  return (
    <div className={styles.container}>
      <p data-title-shipping>FRETE E PRAZO:</p>
      <div data-input-container-shipping>
        <CepInput
          data-input-shipping
          onChange={handleOnInput}
          placeholder="Digite seu CEP"
          value={input.postalCode}
        />
        <button data-button-shipping onClick={handleSubmitWithModal}>
          Consultar
        </button>
      </div>
      <a
        data-link-shipping
        href="https://buscacepinter.correios.com.br/app/endereco/index.php"
        target="_blank"
      >
        Não sei meu CEP
      </a>

      <ShippingModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setHasConsulted(false);
        }}
        shippingOptions={processedOptions}
      />
    </div>
  );
}
