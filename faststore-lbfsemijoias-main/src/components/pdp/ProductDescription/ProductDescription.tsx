import { usePDP } from "@faststore/core";
import style from "./ProductDescription.module.scss";
import { CMSProductsDescriptionsProps } from "./types";

export const ProductDescription = ({
  productDescriptions,
  open = true,
}: {
  productDescriptions?: CMSProductsDescriptionsProps[];
  open?: boolean;
}) => {
  const { data } = usePDP();

  if (!data) return null;

  return <></>;
};

ProductDescription.displayName = "ProductDescription";
export default ProductDescription;
