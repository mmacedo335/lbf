import type { MouseEventHandler } from "react";
import { useMemo, useState } from "react";

import { BuyButton } from "@faststore/ui";
import type { ProductDetailsFragment_ProductFragment } from "@generated/graphql";

import { useUI } from "@faststore/ui";
import NotAvailableButton from "src/components/product/NotAvailableButton";
import { CartItem, cartStore, useCart } from "src/sdk/cart";
import { useBuyButton } from "src/sdk/cart/useBuyButton";

// LBF Tracking - Adicionar ao Carrinho
const trackAdicionouProdutoAoCarrinho = (cartData: {
  id_produto: string;
  nome_departamento: string;
  categorias_produto: string;
  nome_produto: string;
  preco_produto: number;
  url_produto: string;
  marca: string;
  variante: string;
  quantidade: number;
}) => {
  if (typeof window === "undefined") return;

  const event = {
    event: "adicionou-produto-ao-carrinho",
    timestamp: Date.now(),
    page_path: window.location.pathname,
    browser: navigator.userAgent.includes("Chrome") ? "Chrome" : "Other",
    dispositivo:
      /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      )
        ? "Mobile"
        : "Desktop",
    sistema_operacional: navigator.userAgent.includes("Windows")
      ? "Windows"
      : "Other",
    utm_source: sessionStorage.getItem("utm_source") || undefined,
    utm_medium: sessionStorage.getItem("utm_medium") || undefined,
    utm_campaign: sessionStorage.getItem("utm_campaign") || undefined,
    ...cartData,
  };

  if ((window as any).dataLayer) {
    (window as any).dataLayer.push(event);
  }
};

import styles from "./AddToCartButton.module.scss";
import StockToast from "../../../general/AddToCartShelf/StockToast";

type AddToCartButtonProps = {
  product: ProductDetailsFragment_ProductFragment;
  selectedItems: CartItem[];
  quantity: number;
  text?: string;
  dontOpenCart?: boolean;
  callbackOnClick?: () => void;
};

export const AddToCartButton = ({
  product,
  selectedItems,
  quantity,
  dontOpenCart = false,
  callbackOnClick,
  text = "ADICIONAR À SACOLA",
}: AddToCartButtonProps) => {
  const { closeCart } = useUI();
  const {
    id,
    sku,
    gtin,
    name: variantName,
    brand,
    isVariantOf,
    image: productImages,
    additionalProperty,
    offers: {
      offers: [{ availability, price, listPrice, seller }],
    },
  } = product;

  const { items } = useCart();
  const [showStockToast, setShowStockToast] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const selectedSku = sku;

  const formattedAdditionalProperty =
    additionalProperty?.map((prop: any) => ({
      ...prop,
      valueReference: prop.valueReference || "SELF",
    })) || [];

  const buyProps = useBuyButton({
    id,
    price,
    listPrice,
    seller,
    quantity,
    listPriceWithTaxes: listPrice,
    priceWithTaxes: price,
    itemOffered: {
      sku,
      name: variantName,
      gtin,
      image: productImages,
      brand,
      isVariantOf,
      additionalProperty: formattedAdditionalProperty,
      unitMultiplier: 1,
    },
  });

  const outOfStock = useMemo(
    () => availability === "https://schema.org/OutOfStock",
    [availability]
  );

  return outOfStock ? (
    <NotAvailableButton>ESGOTADO</NotAvailableButton>
  ) : (
    <>
      <BuyButton
        {...buyProps}
        className={styles.container}
        onClick={async (buy) => {
          if (!selectedSku) return;
          setIsLoading(true);

          try {
            const response = await fetch(
              `/_v/inventory/${String(selectedSku)}`,
              {
                method: "GET",
                headers: {
                  "Content-Type": "application/json",
                  Accept: "application/json",
                },
                cache: "force-cache",
              }
            );

            if (!response.ok) {
              setShowStockToast(true);
              setIsLoading(false);
              return;
            }

            const data = await response.json();

            const totalQuantity = data?.balance?.[0]?.totalQuantity;

            if (totalQuantity === undefined || totalQuantity === null) {
              setShowStockToast(true);
              setIsLoading(false);
              return;
            }

            const cartItem = items.find(
              (item) => item.itemOffered?.sku === selectedSku
            );

            const currentQuantityInCart = cartItem?.quantity || 0;

            const totalQuantityToAdd = currentQuantityInCart + quantity;

            if (totalQuantityToAdd > totalQuantity) {
              setShowStockToast(true);
              setIsLoading(false);
              return;
            }

            buyProps.onClick(buy);

            // if (onAddToCart) {
            //   onAddToCart();
            // }

            trackAdicionouProdutoAoCarrinho({
              id_produto: isVariantOf.productGroupID,
              nome_departamento: "Unknown",
              categorias_produto: "Unknown",
              nome_produto: isVariantOf.name,
              preco_produto: price,
              url_produto: window.location.href,
              marca: brand.name,
              variante: selectedSku,
              quantidade: quantity,
            });

            setIsLoading(false);
          } catch (err) {
            setShowStockToast(true);
            setIsLoading(false);
            console.error("Erro no fetch inventory", err);
          }
        }}
      >
        {isLoading ? "Carregando..." : text}
      </BuyButton>
      <StockToast
        isVisible={showStockToast}
        message={`A quantidade desejada para o item ${variantName} não está disponível`}
        onHide={() => setShowStockToast(false)}
      />
    </>
  );
};
