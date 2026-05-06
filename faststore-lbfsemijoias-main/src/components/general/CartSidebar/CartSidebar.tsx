import { sendAnalyticsEvent } from "@faststore/sdk";
import {
  Button as UIButton,
  CartSidebar as UICartSidebar,
  CartSidebarFooter as UICartSidebarFooter,
  CartSidebarList as UICartSidebarList,
} from "@faststore/ui";

import type { CartSidebarProps as UICartSidebarProps } from "@faststore/ui";

import type { CurrencyCode, ViewCartEvent } from "@faststore/sdk";
import { Icon, useFadeEffect, useUI } from "@faststore/ui";
import React, { Suspense, useCallback, useEffect, useMemo } from "react";
import { useCart, type Cart } from "src/sdk/cart";

import { useSession } from "src/sdk/session";

import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";
import OrderSummary from "./OrderSummary";
import styles from "./CartSidebar.module.scss";
import Shipping from "../Shipping/Shipping";
import Image from "next/image";
import cart from "./assets/cart.svg";

import { useCheckoutButtonCustom } from "../../../hooks/useCheckoutButtonCustom";

function useViewCartEvent() {
  const {
    currency: { code },
  } = useSession();
  const { items, gifts, total } = useCart();

  const sendViewCartEvent = useCallback(() => {
    return sendAnalyticsEvent<ViewCartEvent>({
      name: "view_cart",
      params: {
        currency: code as CurrencyCode,
        value: total,
        items: items.concat(gifts).map((item) => ({
          item_id: item.itemOffered.isVariantOf.productGroupID,
          item_name: item.itemOffered.isVariantOf.name,
          item_brand: item.itemOffered.brand.name,
          item_variant: item.itemOffered.sku,
          quantity: item.quantity,
          price: item.price,
          discount: item.listPrice - item.price,
          currency: code as CurrencyCode,
          item_variant_name: item.itemOffered.name,
          product_reference_id: item.itemOffered.gtin,
        })),
      },
    });
  }, [code, gifts, items, total]);

  return useMemo(() => ({ sendViewCartEvent }), [sendViewCartEvent]);
}

export interface CartSidebarProps {
  title?: UICartSidebarProps["title"];
  alert?: {
    icon?: {
      icon: string;
      alt: string;
    };
    text?: UICartSidebarProps["alertText"];
  };
  checkoutButton?: {
    label?: string;
    loadingLabel?: string;
    icon?: {
      icon: string;
      alt: string;
    };
  };
  quantitySelector?: {
    useUnitMultiplier?: boolean;
  };
}

function CartSidebar({
  title = "Meu Carrinho",
  alert: {
    icon: { icon: alertIcon, alt: alertIconAlt } = {
      icon: "Alert",
      alt: "Alert",
    },
    text: alertText = "",
  } = {},
  checkoutButton: {
    label: checkoutLabel = "FINALIZAR COMPRA",
    loadingLabel: checkoutLoadingLabel = "PROCESSANDO...",
    icon: { icon: checkoutButtonIcon, alt: checkoutButtonIconAlt } = {
      icon: "ArrowRight",
      alt: "Arrow Right",
    },
  } = {},
  quantitySelector,
}: CartSidebarProps) {
  const btnProps = useCheckoutButtonCustom();
  const { items, gifts, totalUniqueItems, isValidating, subTotal, total } =
    useCart();
  const { cart: displayCart, closeCart } = useUI();
  const { fadeOut } = useFadeEffect();
  const { sendViewCartEvent } = useViewCartEvent();
  const { person } = useSession();
  const [minimumOrderValue, setMinimumOrderValue] = React.useState(1000);

  const isEmpty = useMemo(() => items.length === 0, [items]);

  useEffect(() => {
    if (!displayCart) {
      return;
    }

    sendViewCartEvent();
  }, [displayCart, sendViewCartEvent]);

  useEffect(() => {
    const fetchMinimumOrderValue = async () => {
      if (!person?.email) {
        setMinimumOrderValue(1500);
        return;
      }

      try {
        const specialRes = await fetch(
          `/api/io/safedata/CL/search?_fields=specialUser&email=${person.email}`
        );
        const specialData = await specialRes.json();
        const specialUser =
          Array.isArray(specialData) &&
          specialData.length > 0 &&
          specialData[0]?.specialUser === true;

        const response = await fetch(`/api/io/historico-pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: person.email }),
        });

        const data = await response.json();
        const validOrders =
          data?.list?.filter(
            (order: { status: string }) => order.status !== "canceled"
          ) || [];
        const hasOrders = validOrders.length > 0;

        if (!hasOrders) {
          if (specialUser) {
            setMinimumOrderValue(500);
          } else {
            setMinimumOrderValue(1500);
          }
        } else {
          setMinimumOrderValue(500);
        }
      } catch (err) {
        console.error("Erro ao buscar histórico ou specialUser:", err);
        setMinimumOrderValue(1500);
      }
    };
    fetchMinimumOrderValue();
  }, [displayCart]);

  return (
    <>
      {displayCart && (
        <Suspense fallback={null}>
          <div
            className={`section ${styles.section} section-cart-sidebar`}
            onClick={closeCart}
          >
            <div data-fs-modal-content onClick={(e) => e.stopPropagation()}>
              <div data-fs-slide-over-header>
                <div data-fs-cart-sidebar-title>
                  <Icon name="ShoppingCart" width={15} height={16} />
                  MINHA SACOLA
                </div>
                <button data-close-button onClick={closeCart}>
                  <Icon name="X" width={14} height={14} />
                </button>
              </div>
              {isEmpty ? (
                <div className={styles.emptyCartContent}>
                  <h2 className={styles.emptyTitle}>SACOLA VAZIA</h2>
                  <p className={styles.emptyDescription}>
                    Adicione produtos à sacola para continuar sua compra
                  </p>
                </div>
              ) : (
                <div data-fs-list>
                  {items.map((item: Cart["items"][0]) => (
                    <div key={item.id} data-product-item>
                      <CartItem
                        item={item}
                        useUnitMultiplier={
                          quantitySelector?.useUnitMultiplier ?? false
                        }
                      />
                    </div>
                  ))}
                </div>
              )}

              <div data-fs-cart-sidebar-footer>
                <div className={styles.shippingBar}>
                  <div className={styles.shippingBarContentI}>
                    <Shipping />
                  </div>
                </div>

                <div className={styles.footerContent}>
                  <div className={styles.subtotalRow}>
                    <span className={styles.subtotalLabel}>Subtotal</span>
                    <span className={styles.subtotalValue}>
                      {subTotal?.toLocaleString("pt-br", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </span>
                  </div>

                  <div className={styles.totalRow}>
                    <span className={styles.totalLabel}>Total</span>
                    <span className={styles.totalValue}>
                      {total?.toLocaleString("pt-br", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </span>
                  </div>

                  <button className={styles.checkoutButton} {...btnProps}>
                    {checkoutLabel}
                  </button>

                  <div className={styles.minimumOrder}>
                    {(() => {
                      const difference = minimumOrderValue - total;
                      if (difference > 0) {
                        return (
                          <>
                            Faltam{" "}
                            <strong>
                              {difference.toLocaleString("pt-br", {
                                style: "currency",
                                currency: "BRL",
                              })}
                            </strong>{" "}
                            para o valor mínimo
                          </>
                        );
                      } else {
                        return (
                          <p className={styles.achieved}>
                            Você atingiu o valor mínimo para compras
                          </p>
                        );
                      }
                      return null;
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Suspense>
      )}
    </>
  );
}

export default CartSidebar;
