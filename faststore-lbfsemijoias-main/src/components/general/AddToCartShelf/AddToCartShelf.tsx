import { BuyButton } from "@faststore/ui";
import { ReactNode, useState } from "react";

import { useBuyButton } from "src/sdk/cart/useBuyButton";
import StockToast from "./StockToast";

// LBF Tracking - Adicionar ao Carrinho (Shelf)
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
import styles from "./AddToCartShelf.module.scss";
import { useCart } from "src/sdk/cart";

function CardAddToCart({
  product,
  quantity,
  children,
  onAddToCart,
}: {
  product: any;
  quantity: number;
  children: ReactNode;
  onAddToCart?: () => void;
}) {
  const {
    id,
    sku,
    gtin,
    unitMultiplier,
    name: variantName,
    brand,
    isVariantOf,
    image: productImages,
    additionalProperty,

    offers: {
      offers: [{ price, listPrice, seller }],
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
      sku: selectedSku,
      name: variantName,
      gtin,
      image: productImages,
      brand,
      isVariantOf,
      additionalProperty: formattedAdditionalProperty,
      unitMultiplier,
    },
  });

  return (
    <>
      <BuyButton
        {...buyProps}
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

            if (onAddToCart) {
              onAddToCart();
            }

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
        className={styles.buyButton}
      >
        {isLoading ? "Carregando..." : children}
      </BuyButton>
      <StockToast
        isVisible={showStockToast}
        message={`A quantidade desejada para o item ${variantName} não está disponível`}
        onHide={() => setShowStockToast(false)}
      />
    </>
  );
}

export default CardAddToCart;
