import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";

import type { CurrencyCode, ViewItemEvent } from "@faststore/sdk";
import { sendAnalyticsEvent } from "@faststore/sdk";

// LBF Tracking - Visualização de Produto
const trackAcessouProduto = (productData: {
  id_produto: string;
  nome_departamento: string;
  nome_categoria: string;
  nome_produto: string;
  preco_produto: number;
  sku_produto: string;
  marca: string;
  url_produto: string;
}) => {
  if (typeof window === "undefined") return;

  const event = {
    event: "acessou-produto",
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
    ...productData,
  };

  if ((window as any).dataLayer) {
    (window as any).dataLayer.push(event);
  }
};
import { ProductTitle, DiscountBadge } from "@faststore/ui";

import type { AnalyticsItem } from "src/sdk/analytics/types";
import { usePDP } from "src/sdk/overrides/PageProvider";
import { useSession } from "src/sdk/session";
import ApprovedUserGuard from "../../general/ApprovedUserGuard";
import { useGlobalLoginHandler } from "../../../hooks/useGlobalLoginHandler";

import ProductDetailsSettings from "./components/ProductDetailsSettings";
import ImageGallery from "./components/ImageGallery";
import ShippingSimulation from "./components/ShippingSimulation";

import {
  formatPrice,
  formatPriceWithoutDecimals,
} from "../../utils/formatPrice";

import styles from "./CustomProductDetails.module.scss";
import { ImageProps } from "../MeasureTable/MeasureTable";
import FlagContainer from "../../ui/Flag/FlagContainer";
import { FlagContainerProps } from "../../ui/Flag/types";
import FlagPdpContainer from "../../ui/Flag/FlagPdpContainer";
import WishlistToast from "./components/WishlistToast/WishlistToast";
// import { CountDownCollection } from "../../general/CountDownCollection/CountDownCollection";
import { useCountDown } from "../../../hooks/useCountDown";
import { getClosestMatchedCollection } from "../../utils/getClosestMatchedCollection";
import Upsell from "./components/Upsell/Upsell";
import SkuSelectorPDP from "./components/SkuSelectorPDP";
import PdpAccordion from "./components/PdpAccordion";
import CustomBreadcrumb from "../../CustomBreadcrumb/CustomBreadcrumb";
import ProductPrice from "./components/ProductPrice";
import ProductInstallments from "./components/Installments/ProductInstallments";

export interface ProductDetailsProps {
  upsellProduct: {
    title: string;
  };
  productTitle: {
    refNumber: boolean;
    discountBadge: {
      size: "big" | "small";
      showDiscountBadge: boolean;
    };
  };
  shippingSimulator: {
    title: string;
    inputLabel: string;
    link: {
      to: string;
      text: string;
    };
    shippingOptionsTableTitle: string;
  };

  countdownTextPdp?: {
    textOne?: string;
    textTwo?: string;
  };
}

function CustomProductDetails({
  productTitle: {
    refNumber: showRefNumber,
    discountBadge: { showDiscountBadge, size: discountBadgeSize },
  },
  shippingSimulator: {
    title: shippingSimulatorTitle,
    inputLabel: shippingSimulatorInputLabel,
    shippingOptionsTableTitle: shippingSimulatorOptionsTableTitle,
    link: { to: shippingSimulatorLinkUrl, text: shippingSimulatorLinkText },
  },
  countdownTextPdp,
  upsellProduct = {
    title: "Ou adquira este produto + um complemento especial:",
  },
}: ProductDetailsProps) {
  const { currency, person } = useSession();
  const quantity = 1;
  const context = usePDP();
  const router = useRouter();
  const [showWishlistToast, setShowWishlistToast] = useState<boolean>(false);
  const productRef = useRef(null);
  const { handleLoginClick } = useGlobalLoginHandler();

  const product = context?.data?.product;
  const isValidating = context?.data?.isValidating;

  if (!product) {
    throw new Error("NotFound");
  }

  const handleVariantChange = (slugWithSku: string | null) => {
    if (!slugWithSku) return;

    router.push(`/${slugWithSku}/p`);
  };

  const {
    id,
    sku,
    gtin,
    name: variantName,
    brand,
    isVariantOf,
    isVariantOf: { name, productGroupID: productId },
    image: productImages,
    offers: {
      offers: [{ availability, price, listPrice, seller }],
      lowPrice,
    },
  } = product;

  // Evento de analytics quando o produto mudar
  useEffect(() => {
    if (!product) return;

    try {
      // Evento padrão
      sendAnalyticsEvent<ViewItemEvent<AnalyticsItem>>({
        name: "view_item",
        params: {
          currency: currency.code as CurrencyCode,
          value: price,
          items: [
            {
              item_id: isVariantOf.productGroupID,
              item_name: isVariantOf.name,
              item_brand: brand.name,
              item_variant: sku,
              price,
              discount: listPrice - price,
              currency: currency.code as CurrencyCode,
              item_variant_name: variantName,
              product_reference_id: gtin,
            },
          ],
        },
      });

      // Evento custom LBF
      trackAcessouProduto({
        id_produto: isVariantOf.productGroupID,
        nome_departamento:
          product?.breadcrumbList?.itemListElement?.[0]?.name || "Unknown",
        nome_categoria:
          product?.breadcrumbList?.itemListElement?.[1]?.name || "Unknown",
        nome_produto: isVariantOf.name,
        preco_produto: price,
        sku_produto: sku,
        marca: brand.name,
        url_produto: window.location.href,
      });
    } catch (error) {
      console.log("Datalayer Error", error);
    }
  }, [product.id, sku]);

  const outOfStock = useMemo(
    () => availability === "https://schema.org/OutOfStock",
    [availability]
  );

  const flagProps = context?.data
    ?.product as unknown as FlagContainerProps["product"];

  const CODE_RE = /\b([A-Z]{2}\d{8})\b/;

  const { cleanTitle, codeSubtitle } = useMemo(() => {
    const raw = isVariantOf?.name ?? "";
    const match = raw.match(CODE_RE);
    const code = match ? match[1] : "";

    const cleaned =
      raw
        .replace(CODE_RE, "")
        .replace(/\s*-\s*/, " ")
        .replace(/\s+/g, " ")
        .trim() || raw;

    return { cleanTitle: cleaned, codeSubtitle: code };
  }, [isVariantOf?.name]);

  return (
    <>
      <CustomBreadcrumb
        breadcrumbList={product?.breadcrumbList?.itemListElement ?? []}
      />
      <div
        className={`${styles.section} ${styles.sectionProductDetails}  container productDetails`}
        ref={productRef}
      >
        {showWishlistToast && <WishlistToast productRef={productRef} />}

        <div data-fs-image-gallery--container>
          <ImageGallery
            data-fs-custom-product-details-gallery
            images={productImages}
            showWishlistToast={setShowWishlistToast}
          />
          <div data-fs-custom-product-details-info>
            {/* {countdownCollection && !outOfStock && (
            <CountDownCollection
              key={countdownCollection.collectionId}
              text={countdownTextPdp?.textOne}
              textTwo={countdownTextPdp?.textTwo}
              endDate={countdownCollection.endDate}
            />
          )} */}
            <header data-fs-custom-product-details-header>
              <div data-fs-custom-product-details-header-texts>
                <div data-fs-custom-product-details-flags-ratings>
                  <FlagPdpContainer product={flagProps} type="productName" />
                </div>

                <ProductTitle
                  title={<h1>{cleanTitle}</h1>}
                  label={
                    showDiscountBadge && (
                      <DiscountBadge
                        size={discountBadgeSize}
                        listPrice={listPrice}
                        spotPrice={lowPrice}
                      />
                    )
                  }
                  refNumber={showRefNumber ? productId : ""}
                />

                {gtin && <p data-fs-custom-product-details-subtitle>{gtin}</p>}

                {!outOfStock && (
                  <ApprovedUserGuard>
                    <section data-fs-product-details-values>
                      <ProductPrice
                        data-fs-product-details-prices
                        value={price}
                        listPrice={listPrice}
                        formatter={formatPriceWithoutDecimals}
                      />
                    </section>
                  </ApprovedUserGuard>
                )}
              </div>
            </header>
            <SkuSelectorPDP
              product={product}
              onSkuChange={handleVariantChange}
              outOfStock={outOfStock}
            />
            <ApprovedUserGuard
              fallback={
                <button
                  onClick={handleLoginClick}
                  data-fs-custom-product-button-login
                >
                  Faça login
                </button>
              }
            >
              <ProductDetailsSettings
                product={product}
                isValidating={isValidating || false}
                quantity={quantity}
              />
            </ApprovedUserGuard>

            <PdpAccordion
              description={product.description}
              shippingNode={
                !outOfStock ? (
                  <ShippingSimulation
                    data-fs-product-details-section
                    data-fs-product-details-shipping
                    formatter={formatPrice}
                    idkPostalCodeLinkProps={{
                      href: shippingSimulatorLinkUrl,
                      children: shippingSimulatorLinkText,
                    }}
                    productShippingInfo={{
                      id,
                      quantity,
                      seller: seller.identifier,
                    }}
                    title={shippingSimulatorTitle}
                    inputLabel={shippingSimulatorInputLabel}
                    optionsLabel={shippingSimulatorOptionsTableTitle}
                  />
                ) : null
              }
            />
            {/* <ProductDetailsSettings
            product={product}
            isValidating={!!isValidating}
            quantity={quantity}
          /> */}
            <Upsell upsellTitle={upsellProduct.title} />
          </div>
        </div>
      </div>
    </>
  );
}

export default CustomProductDetails;
