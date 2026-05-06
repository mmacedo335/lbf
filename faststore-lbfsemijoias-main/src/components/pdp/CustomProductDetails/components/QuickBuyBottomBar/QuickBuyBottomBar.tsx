import Image from "next/image";
import React from "react";
import { ImageProps } from "../../../MeasureTable/MeasureTable";
import { ProductDetailsFragment_ProductFragment } from "@generated/graphql";

export default function QuickBuyBottomBar({
  image,
  setQuantity,
  price,
  listPrice,
  formatPrice,
  product,
  quantity,
}: {
  image: ImageProps;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  price: number;
  listPrice: number;
  formatPrice: (price: number) => string;
  product: ProductDetailsFragment_ProductFragment;
  quantity: number;
}) {
  return <></>;
}
