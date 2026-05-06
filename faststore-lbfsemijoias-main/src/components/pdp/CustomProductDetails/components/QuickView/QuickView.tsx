import React from "react";
import { ProductDetailsFragment_ProductFragment } from "@generated/graphql";

export default function QuickView({
  product,
  setIsOpenModal,
}: {
  product: ProductDetailsFragment_ProductFragment & {
    availableInstallments: Array<{
      installmentPaymentSystemName: string;
      installmentValue: number;
      installmentInterest: number;
      installmentNumber: number;
    } | null> | null;
  };
  setIsOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return <></>;
}
