import { useMemo, useState } from "react";

import type { ProductDetailsFragment_ProductFragment } from "@generated/graphql";
import { ImageProps } from "../../../MeasureTable/MeasureTable";

interface ProductDetailsSettingsProps {
  product: ProductDetailsFragment_ProductFragment & {
    availableInstallments: Array<{
      installmentPaymentSystemName: string;
      installmentValue: number;
      installmentInterest: number;
      installmentNumber: number;
    } | null> | null;
  };
  isValidating: boolean;
  quantity: number;
}

function ProductDetailsSettings({ product }: ProductDetailsSettingsProps) {
  return <></>;
}

export default ProductDetailsSettings;
