import Image from "next/image";
import Link from "next/link";
import FlagContainer from "../../ui/Flag/FlagContainer";
import { ProductNodeProps, ShelfProductProps } from "../../ui/ShelfUI/types";
import { formatPrice } from "../../utils/formatPrice";
import CardAddToCart from "../AddToCartShelf/AddToCartShelf";
import style from "./Shelf.module.scss";
import { useMemo, useState, useEffect } from "react";
import {
  CountDownCollection,
  MasterDataProps,
} from "../CountDownCollection/CountDownCollection";
import { getClosestMatchedCollection } from "../../utils/getClosestMatchedCollection";
import SkuList from "./product/SkuList";
import Plus from "./assets/Plus.svg";
import Cart from "./assets/Cart.svg";
import { useSession } from "src/sdk/session";
import { useUI } from "@faststore/ui";
import { useBuyButton } from "src/sdk/cart/useBuyButton";
import { cartStore, useCart } from "src/sdk/cart";
import ApprovedUserGuard from "../ApprovedUserGuard";
import { useCartAnalytics } from "../../../hooks/useCartAnalytics";
import { useIsMobile } from "src/customizations/src/components/general/VipCollectionsShowcase/VipCollectionsShowcase";
import CartToast from "./CartToast";
import { useGlobalLoginHandler } from "../../../hooks/useGlobalLoginHandler";
import { useProductsQuery } from "@faststore/core";
import StockToast from "../AddToCartShelf/StockToast";

const ShelfItem = ({
  aspectRatio,
  resultMasterDataCountdowns,
  countdownTextShelf,
  ...product
}: ProductNodeProps & { aspectRatio: number; shouldCreateLink?: boolean }) => {
  const productInfo: ShelfProductProps = {
    ...product,
    src: product.image[0].url,
    srcHover: product.image[1]?.url,
    url: `/${product.slug}/p`,
    alt: product.image[0].alternateName,
    title: product.isVariantOf.name,
    listPrice: product.offers.offers[0].listPrice,
    price: product.offers.offers[0].price,
    collections: product.collections ?? [],
    id: product.id,
    availableInstallments: product.availableInstallments,
  };

  return (
    <div key={product.slug} className={style.containerGridAllProducts}>
      <InsideBlock
        product={productInfo}
        productInfo={productInfo}
        productFull={product}
        aspectRatio={aspectRatio}
        resultMasterDataCountdowns={resultMasterDataCountdowns}
        countdownTextShelf={countdownTextShelf}
      />
    </div>
  );
};

const InsideBlock = ({
  product,
  productInfo,
  productFull,
  aspectRatio,
  resultMasterDataCountdowns,
  countdownTextShelf,
}: {
  product: ShelfProductProps;
  aspectRatio: number;
  resultMasterDataCountdowns?: MasterDataProps[];
  productInfo: ShelfProductProps;
  productFull: ProductNodeProps;
  countdownTextShelf?: {
    textOne?: string;
    textTwo?: string;
  };
}) => {
  const { person } = useSession();
  const { openCart } = useUI();
  const { sendCartItemEvent } = useCartAnalytics();
  const isMobile = useIsMobile(1024);
  const { items } = useCart();
  const { handleLoginClick } = useGlobalLoginHandler();
  const [showStockToast, setShowStockToast] = useState(false);

  const [preview, setPreview] = useState<{
    image?: string;
    hoverImage?: string;
    title?: string;
    slug?: string;
    sku?: string;
  }>({});

  const groupId = productFull.isVariantOf?.productGroupID ?? "";
  const siblingsData = groupId
    ? useProductsQuery({
        selectedFacets: [{ key: "similars", value: groupId }],
        first: 50,
        after: "0",
      })
    : null;

  const siblingsEdges = siblingsData?.search?.products?.edges;

  const currentProductData = useMemo(() => {
    const previewSku = preview.sku;

    if (!previewSku || !siblingsEdges) {
      return productFull;
    }

    const selectedProduct = siblingsEdges.find(
      (edge: any) => edge.node.sku === previewSku
    )?.node;

    return selectedProduct || productFull;
  }, [preview, siblingsEdges, productFull]);

  const extractVariationsFromSlug = (
    sku: string,
    slugsMap: any
  ): Record<string, string> => {
    const slug = `${productFull.slug.split("-").slice(0, -1).join("-")}-${sku}`;

    for (const [key, value] of Object.entries(slugsMap)) {
      if (value === slug) {
        const parts = (key as string).split("-");
        const result: Record<string, string> = {};

        let currentProp: string | null = null;
        let currentValue: string[] = [];

        const knownProps = ["BANHO", "ARO", "TAMANHO", "TAMANHO ANEIS"];

        for (const part of parts) {
          if (knownProps.includes(part.toUpperCase())) {
            if (currentProp && currentValue.length > 0) {
              result[currentProp] = currentValue.join("-");
            }
            currentProp = part;
            currentValue = [];
          } else {
            if (currentProp) {
              currentValue.push(part);
            }
          }
        }

        if (currentProp && currentValue.length > 0) {
          result[currentProp] = currentValue.join("-");
        }

        return result;
      }
    }

    return {};
  };

  const buildActiveVariations = (additionalProps: any[]) => {
    const activeVars: Record<string, string> = {};
    additionalProps?.forEach((prop: any) => {
      if (prop.name === "BANHO" || prop.name === "Banho") {
        activeVars.BANHO = prop.value;
      }
      if (
        prop.name === "ARO" ||
        prop.name === "TAMANHO ANEIS" ||
        prop.name === "Tamanho"
      ) {
        activeVars.ARO = prop.value;
      }
    });
    return activeVars;
  };

  const productForCart = useMemo(() => {
    let activeVariations: Record<string, string> = {};

    if (preview.sku && preview.sku !== productFull.sku) {
      const slugsMap = (productFull.isVariantOf as any)?.skuVariants?.slugsMap;
      if (slugsMap) {
        activeVariations = extractVariationsFromSlug(preview.sku, slugsMap);
      }
    } else {
      activeVariations = buildActiveVariations(
        currentProductData.additionalProperty
      );
    }

    return {
      ...currentProductData,
      sku: preview.sku || currentProductData.sku,
      id: preview.sku || currentProductData.id,
      name: preview.title || currentProductData.name,
      slug: preview.slug || currentProductData.slug,
      image: preview.image
        ? [
            {
              url: preview.image,
              alternateName: preview.title || currentProductData.name,
            },
          ]
        : currentProductData.image,
      isVariantOf: {
        ...currentProductData.isVariantOf,
        skuVariants: {
          ...(currentProductData.isVariantOf as any).skuVariants,
          activeVariations,
        },
      },
    };
  }, [currentProductData, preview, productFull]);

  const getProductQuantity = () => {
    const currentSku = (preview as any).sku || productFull.sku;

    const cartItem = items.find((item) => item.itemOffered.sku === currentSku);

    return cartItem ? cartItem.quantity : 0;
  };

  const showCartToast = () => {
    setTimeout(() => {}, 100);
  };

  const handleQuickAdd = async (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    if (!person) {
      return;
    }

    const currentSku = preview.sku || productFull.sku;
    const currentId = preview.sku || productFull.id;

    const {
      gtin,
      name: variantName,
      brand,
      isVariantOf,
      additionalProperty,
      offers: {
        offers: [{ price, listPrice, seller }],
      },
    } = currentProductData;

    const currentName = preview.title || variantName;

    const productImages = preview.image
      ? [{ url: preview.image, alternateName: currentName }]
      : currentProductData.image;

    let activeVariations: Record<string, string> = {};

    if (preview.sku && preview.sku !== productFull.sku) {
      const slugsMap = (productFull.isVariantOf as any)?.skuVariants?.slugsMap;
      if (slugsMap) {
        activeVariations = extractVariationsFromSlug(preview.sku, slugsMap);
      }
    } else {
      activeVariations = buildActiveVariations(additionalProperty);
    }

    const formattedAdditionalProperty = additionalProperty.map((prop: any) => ({
      ...prop,
      valueReference: prop.valueReference || "SELF",
    }));

    try {
      const response = await fetch(`/_v/inventory/${String(currentSku)}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        cache: "force-cache",
      });

      if (!response.ok) {
        setShowStockToast(true);
        return;
      }

      const data = await response.json();
      const totalQuantity = data?.balance?.[0]?.totalQuantity;

      if (totalQuantity === undefined || totalQuantity === null) {
        setShowStockToast(true);
        return;
      }

      const cartItem = items.find(
        (item) => item.itemOffered?.sku === currentSku
      );

      const currentQuantityInCart = cartItem?.quantity || 0;

      const totalQuantityToAdd = currentQuantityInCart + 1;

      if (totalQuantityToAdd > totalQuantity) {
        setShowStockToast(true);
        return;
      }
    } catch (err) {
      setShowStockToast(true);

      console.error("Error no fetch inventory", err);
      return;
    }

    // Cria o item do carrinho
    const cartItem = {
      id: currentId,
      price,
      listPrice,
      priceWithTaxes: price,
      listPriceWithTaxes: listPrice,
      seller,
      quantity: 1,
      itemOffered: {
        sku: currentSku,
        name: currentName,
        gtin,
        image: productImages,
        brand,
        isVariantOf: {
          ...isVariantOf,
          skuVariants: {
            ...(isVariantOf as any).skuVariants,
            activeVariations,
          },
        },
        additionalProperty: formattedAdditionalProperty,
        unitMultiplier: 1,
      },
    };

    cartStore.addItem(cartItem);

    showCartToast();

    try {
      sendCartItemEvent(cartItem, 1);
    } catch (error) {
      console.log(error);
    }

    try {
      openCart();
    } catch (error) {
      console.log(error);
    }
  };

  const difference = product.listPrice - product.price;
  const hasDifference = difference > 0;

  const displayImage = preview.image ?? product.src;
  const displayHoverImage = product?.srcHover;

  const flagProps = {
    listPrice: product.listPrice,
    price: product.price,
    collections: product.collections,
  };

  const availability = product.offers.offers[0].availability;
  const outOfStock = useMemo(
    () => availability === "https://schema.org/OutOfStock",
    [availability]
  );

  const productPrices = (
    <>
      {hasDifference && (
        <p data-shelf-list-price>{formatPrice(product.listPrice)}</p>
      )}
      <p data-shelf-price>{formatPrice(product.price)}</p>
    </>
  );

  const closestMatch = getClosestMatchedCollection(
    product.collections,
    resultMasterDataCountdowns
  );

  const countdownCollectionPLP = closestMatch.find((collection) => {
    const dateInUTC = new Date(collection?.endDate ?? "0");
    const localTargetDate = dateInUTC.getTime() + 3 * 60 * 60 * 1000;

    return (
      collection?.showCountdown &&
      collection?.countdownOnProductCards &&
      localTargetDate > Date.now()
    );
  });

  const raw = product?.title ?? "";
  const CODE_RE = /\b([A-Z]{2}\d{8})\b/;

  function parseCodeAndName(input: string) {
    const match = input.match(CODE_RE);
    const code = match ? match[1] : null;

    let name = input
      .replace(CODE_RE, "")
      .replace(/\s*-\s*/, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!name) {
      name =
        product?.title ||
        productInfo?.title ||
        productFull?.isVariantOf?.name ||
        input;
    }

    return { code, name };
  }

  const { code, name } = parseCodeAndName(raw);
  const href = preview.slug || product?.url || "#";

  const codeGtin = product?.gtin ?? productFull?.gtin ?? "";

  return (
    <div
      data-shelf--container
      className={`${
        displayHoverImage ? "data-shelf--container--nothover" : ""
      }`}
    >
      <div
        style={{ aspectRatio: aspectRatio, position: "relative" }}
        data-shelf-img-container
      >
        <Link href={preview.slug ?? product.url} data-shelf-product-all-links>
          <div data-shelf-img-click-area>
            <FlagContainer product={flagProps} />
            <Image
              key={displayImage}
              src={displayImage}
              alt={product.alt}
              fill
              data-shelf-img-nothover
              loading="lazy"
            />
            {displayHoverImage && (
              <Image
                key={`h-${displayHoverImage}`}
                src={displayHoverImage}
                alt={product.alt}
                fill
                data-shelf-img-hover
                loading="lazy"
              />
            )}

            <button
              onClick={handleQuickAdd}
              data-shelf-img-click-plus
              className={
                person ? style.plusButtonActive : style.plusButtonInactive
              }
              title={
                person
                  ? "Adicionar ao carrinho"
                  : "Faça login para adicionar ao carrinho"
              }
            >
              <Image {...Plus} alt="Plus" />
            </button>

            {getProductQuantity() > 0 && (
              <CartToast
                quantity={getProductQuantity()}
                isVisible={true}
                onHide={() => {}}
              />
            )}
          </div>
        </Link>
      </div>

      <div data-shelf-infos>
        <div data-shelf-infos-sku>
          <SkuList
            product={productFull}
            previewOnly
            onPreviewChange={(p) => {
              setPreview(p);
            }}
          />
        </div>

        <p data-shelf-title>
          <Link href={href}>{name}</Link>
        </p>

        <p data-shelf-subtitle>
          <Link href={href}>{codeGtin && codeGtin}</Link>
        </p>

        <ApprovedUserGuard>
          <div data-shelf-prices>{outOfStock ? <></> : productPrices}</div>
        </ApprovedUserGuard>
      </div>

      <ApprovedUserGuard
        fallback={
          <a onClick={handleLoginClick} data-shelf-login-button>
            FAÇA LOGIN
          </a>
        }
      >
        <div data-shelf-buy-button>
          {outOfStock ? (
            <div
              data-shelf-out-of-stock-button
              className={style.outOfStockButton}
            >
              ESGOTADO
            </div>
          ) : !isMobile ? (
            <CardAddToCart
              quantity={1}
              product={productForCart}
              onAddToCart={showCartToast}
            >
              ADICIONAR À SACOLA
            </CardAddToCart>
          ) : (
            <CardAddToCart
              quantity={1}
              product={productForCart}
              onAddToCart={showCartToast}
            >
              <Image {...Cart} alt="Cart" width={13} height={14} />
              ADICIONAR
            </CardAddToCart>
          )}
        </div>
      </ApprovedUserGuard>
      <StockToast
        isVisible={showStockToast}
        message={`A quantidade desejada para o item ${
          preview.title ||
          product.title ||
          productFull.isVariantOf?.name ||
          "este produto"
        } não está disponível`}
        onHide={() => setShowStockToast(false)}
      />
    </div>
  );
};

export default ShelfItem;
