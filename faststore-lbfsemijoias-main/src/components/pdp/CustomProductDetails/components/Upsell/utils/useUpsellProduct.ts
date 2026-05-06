import { useState, useEffect, useMemo } from "react";
import { useProductQuery } from "src/sdk/product/useProductQuery";
import { SuggestionProduct } from "../types";

export const useUpsellProduct = (itemId: string) => {
  const [upsellProduct, setUpsellProduct] = useState<SuggestionProduct>();

  const { data, isValidating } = useProductQuery(
    upsellProduct?.items?.[0]?.itemId || ""
  );

  const availability = data?.product?.offers?.offers?.[0]?.availability;
  const isOutOfStock = useMemo(
    () => availability === "https://schema.org/OutOfStock",
    [availability]
  );

  return {
    upsellProduct,
    isValidating,
    isOutOfStock,
    data,
  };
};
