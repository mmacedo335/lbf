import React from "react";
import {
  Button as UIButton,
  Icon as UIIcon,
  EmptyState as UIEmptyState,
} from '@faststore/ui';

interface EmptyCartProps {
  onDismiss: () => void;
}

function EmptyCart({ onDismiss }: EmptyCartProps) {
  return (
    <UIEmptyState
      title="Seu carrinho está vazio!"
      titleIcon={
        <UIIcon name="ShoppingCart" width={56} height={56} weight="thin" />
      }
    >
      <UIButton onClick={onDismiss} variant="secondary">
        Vamos às compras
      </UIButton>
    </UIEmptyState>
  );
}

export default EmptyCart;
