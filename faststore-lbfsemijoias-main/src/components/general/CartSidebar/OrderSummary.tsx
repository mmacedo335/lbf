import React from "react";
import { OrderSummary as UIOrderSummary } from "@faststore/ui";
import type { ReactNode } from "react";
import { formatPrice } from "../../utils/formatPrice";
import CartSlider from "./CartSlider";

interface OrderSummaryProps {
  subTotal: number;
  total: number;
  numberOfItems: number;
  checkoutButton?: ReactNode;
}

function OrderSummary({
  subTotal,
  total,
  numberOfItems,
  checkoutButton,
}: OrderSummaryProps) {
  const discount = subTotal - total;
  const formattedDiscount = formatPrice(discount);

  return (
    <>
      <UIOrderSummary
        subtotalLabel={`Subtotal (${numberOfItems} products)`}
        subtotalValue={formatPrice(subTotal)}
        discountValue={discount > 0 ? `-${formattedDiscount}` : undefined}
        totalValue={formatPrice(total)}
      />
      <CartSlider />
      {checkoutButton}
    </>
  );
}

export default OrderSummary;
