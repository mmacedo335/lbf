import { sendAnalyticsEvent } from "@faststore/sdk";
import { Icon } from "@faststore/ui";
import { useCallback, useMemo, useState } from "react";
import type {
  AddToCartEvent,
  CurrencyCode,
  RemoveFromCartEvent,
} from "@faststore/sdk";

import Image from "next/image";
import { cartStore } from "src/sdk/cart";
import { useSession } from "src/sdk/session";
import { useRemoveButton } from "src/sdk/cart/useRemoveButton";
import type { CartItem as ICartItem } from "src/sdk/cart";
import type { AnalyticsItem } from "src/sdk/analytics/types";
import React from "react";
import { formatPrice } from "../../utils/formatPrice";
import trashCart from "./assets/trashCart.svg";

function useCartItemEvent() {
  const {
    currency: { code },
  } = useSession();

  const sendCartItemEvent = useCallback(
    (item: Props["item"], quantity: number) => {
      const quantityDelta = quantity - item.quantity;

      return sendAnalyticsEvent<
        AddToCartEvent<AnalyticsItem> | RemoveFromCartEvent<AnalyticsItem>
      >({
        name: quantityDelta > 0 ? "add_to_cart" : "remove_from_cart",
        params: {
          currency: code as CurrencyCode,
          value: item.price * Math.abs(quantityDelta),
          items: [
            {
              item_id: item.itemOffered.isVariantOf.productGroupID,
              item_name: item.itemOffered.isVariantOf.name,
              item_brand: item.itemOffered.brand.name,
              item_variant: item.itemOffered.sku,
              quantity: Math.abs(quantityDelta),
              price: item.price,
              discount: item.listPrice - item.price,
              currency: code as CurrencyCode,
              item_variant_name: item.itemOffered.name,
              product_reference_id: item.itemOffered.gtin,
            },
          ],
        },
      });
    },
    [code]
  );

  return useMemo(() => ({ sendCartItemEvent }), [sendCartItemEvent]);
}

type ParsedTitle = {
  productTitle: string;
  productCode?: string;
};

const CODE_REGEX = /\b[A-Z]{2}\d{4,}\w*\b/;

export function parseProductTitle(raw: string): ParsedTitle {
  const full = (raw || "").trim();

  const nameThenCode = /^(.*)\s-\s([A-Z]{2}\d{4,}\w*)$/.exec(full);
  if (nameThenCode) {
    const [, name, code] = nameThenCode;
    return { productTitle: name.trim(), productCode: code.trim() };
  }
  const codeThenName = /^([A-Z]{2}\d{4,}\w*)\s-\s(.*)$/.exec(full);
  if (codeThenName) {
    const [, code, name] = codeThenName;
    return { productTitle: name.trim(), productCode: code.trim() };
  }

  const codeMatch = full.match(CODE_REGEX);
  if (codeMatch) {
    const code = codeMatch[0];
    const title = full
      .replace(code, "")
      .replace(/\s-\s?/, "")
      .trim();
    return {
      productTitle: title || full,
      productCode: code,
    };
  }

  return { productTitle: full };
}

interface Props {
  item: ICartItem;
  useUnitMultiplier?: boolean;
}

function CartItem({ item, useUnitMultiplier = false }: Props) {
  const btnProps = useRemoveButton(item);

  const { sendCartItemEvent } = useCartItemEvent();

  const normalizedItem = useMemo(() => {
    if (!item?.itemOffered?.additionalProperty) {
      return item;
    }

    const needsNormalization = item.itemOffered.additionalProperty.some(
      (prop: any) => !prop.valueReference
    );

    if (!needsNormalization) {
      return item;
    }

    return {
      ...item,
      itemOffered: {
        ...item.itemOffered,
        additionalProperty: item.itemOffered.additionalProperty.map(
          (prop: any) => ({
            ...prop,
            valueReference: prop.valueReference || "SELF",
          })
        ),
      },
    };
  }, [item]);

  const [maxStock, setMaxStock] = useState<number | null>(null);
  const [isMaxStockReached, setIsMaxStockReached] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onQuantityChange = useCallback(
    async (quantity: number) => {
      const itemSku = normalizedItem.itemOffered?.sku;

      if (!itemSku) {
        sendCartItemEvent(normalizedItem, quantity);
        cartStore.updateItemQuantity(normalizedItem.id, quantity);
        return;
      }

      setIsLoading(true);

      try {
        let currentMaxStock = maxStock;

        if (currentMaxStock === null || currentMaxStock === undefined) {
          try {
            const response = await fetch(`/_v/inventory/${String(itemSku)}`, {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              cache: "force-cache",
            });

            if (response.ok) {
              const data = await response.json();
              const totalQuantity = data?.balance?.[0]?.totalQuantity;

              if (totalQuantity !== undefined && totalQuantity !== null) {
                currentMaxStock = totalQuantity;
                setMaxStock(totalQuantity);
              }
            }
          } catch (err) {
            console.error("Erro no fetch de inventory", err);
          }
        }

        if (currentMaxStock === null || currentMaxStock === undefined) {
          sendCartItemEvent(normalizedItem, quantity);
          cartStore.updateItemQuantity(normalizedItem.id, quantity);
          setIsLoading(false);
          return;
        }

        const finalQuantity =
          quantity > currentMaxStock ? currentMaxStock : quantity;

        sendCartItemEvent(normalizedItem, finalQuantity);
        cartStore.updateItemQuantity(normalizedItem.id, finalQuantity);

        setIsMaxStockReached(finalQuantity >= currentMaxStock);
      } finally {
        setIsLoading(false);
      }
    },
    [normalizedItem, sendCartItemEvent, maxStock]
  );

  const skuActiveVariants =
    normalizedItem.itemOffered.isVariantOf.skuVariants?.activeVariations;
  const activeVariations =
    skuActiveVariants &&
    Object.keys(skuActiveVariants).map((key) => ({
      label: key,
      option: skuActiveVariants[key],
    }));

  const fullTitle = normalizedItem.itemOffered.isVariantOf.name;
  const titleParts = fullTitle.split(" - ");
  const { productTitle } = parseProductTitle(fullTitle);

  const productCode =
    titleParts[1] ||
    normalizedItem.itemOffered.additionalProperty?.find(
      (prop: any) =>
        prop.name === "Código do produto" || prop.name === "Product Code"
    )?.value;

  const SIZE_CANDS = [
    "TAMANHO ANEIS",
    "ARO",
    "TAMANHO",
    "Tamanho",
    "Numeração",
    "Medida",
  ];
  const BATH_CANDS = ["BANHO", "Banho"];

  const formatVariants = (variations: any[]) => {
    if (!variations || variations.length === 0) return "";

    const variantMap: { [key: string]: string } = {};

    variations.forEach((variation) => {
      const label = variation.label;

      const isBath = BATH_CANDS.some(
        (cand) => label.toLowerCase() === cand.toLowerCase()
      );

      const isSize = SIZE_CANDS.some(
        (cand) => label.toLowerCase() === cand.toLowerCase()
      );

      if (isBath) {
        variantMap.banho = variation.option;
      } else if (isSize) {
        variantMap.tam = variation.option;
      }
    });

    const parts = [];
    if (variantMap.banho) parts.push(`Banho: ${variantMap.banho}`);
    if (variantMap.tam) parts.push(`Tam: ${variantMap.tam}`);

    return parts.join(" | ");
  };

  const variants = formatVariants(activeVariations || []);

  return (
    <>
      <div data-fs-cart-item-image>
        <Image
          src={normalizedItem.itemOffered.image[0].url}
          alt={normalizedItem.itemOffered.image[0].alternateName}
          width={62}
          height={62}
        />
      </div>

      <div data-fs-cart-item-summary>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <h3 data-fs-cart-item-title>{productTitle}</h3>
            {normalizedItem.itemOffered.gtin && (
              <h4 data-fs-cart-item-code>{normalizedItem.itemOffered.gtin}</h4>
            )}
          </div>
          <button {...btnProps} data-fs-cart-item-remove-button>
            <Image {...trashCart} alt="trashCart" width={12} height={13} />
          </button>
        </div>

        {variants && <div data-fs-cart-item-variants>{variants}</div>}

        <div data-fs-product-price>
          <span data-fs-product-price-value>
            {formatPrice(normalizedItem.price * normalizedItem.quantity)}
          </span>
          <div data-fs-quantity-selector>
            <button
              data-quantity-selector-button="left"
              onClick={() => onQuantityChange(normalizedItem.quantity - 1)}
              disabled={normalizedItem.quantity <= 1}
            >
              -
            </button>
            <input
              data-fs-input
              type="number"
              value={normalizedItem.quantity}
              onChange={(e) => {
                const newQuantity = parseInt(e.target.value) || 1;
                onQuantityChange(newQuantity);
              }}
              min="1"
              max={
                maxStock !== undefined && maxStock !== null
                  ? maxStock
                  : undefined
              }
            />
            <button
              data-quantity-selector-button="right"
              onClick={() => onQuantityChange(normalizedItem.quantity + 1)}
              disabled={isMaxStockReached || isLoading}
              style={{
                opacity: isMaxStockReached || isLoading ? 0.5 : 1,
                cursor:
                  isMaxStockReached || isLoading ? "not-allowed" : "pointer",
              }}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default CartItem;
