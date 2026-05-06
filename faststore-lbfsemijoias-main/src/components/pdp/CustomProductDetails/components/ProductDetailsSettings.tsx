import { useMemo, useState } from "react";

import type { ProductDetailsFragment_ProductFragment } from "@generated/graphql";

import Selectors from "./Selectors";
import ProductPrice from "./ProductPrice";
import { formatPriceWithoutDecimals } from "../../../utils/formatPrice";
import { AddToCartButton } from "./AddToCartButton";
import { QuantitySelector } from "@faststore/ui";
import Image from "next/image";
import styles from "./ProductDetailsSettings.module.scss";
import { ImageProps } from "../../MeasureTable/MeasureTable";
import QuickBuyBottomBar from "./QuickBuyBottomBar/QuickBuyBottomBar";
import RichTextUI from "../../../ui/RichTextUI";
import ProductInstallments from "./Installments/ProductInstallments";
import NotifyMeModal from "./NotifyMeModal";

interface ProductDetailsSettingsProps {
  product: ProductDetailsFragment_ProductFragment & {
    seo: {
      canonical: string;
    };
    availableInstallments: Array<{
      installmentPaymentSystemName: string;
      installmentValue: number;
      installmentInterest: number;
      installmentNumber: number;
    } | null> | null;
  };
  isValidating: boolean;
  quantity: number;
}

function ProductDetailsSettings({ product }: ProductDetailsSettingsProps) {
  const [quantity, setQuantity] = useState(1);
  const [isNotifyModalOpen, setIsNotifyModalOpen] = useState(false);
  const {
    isVariantOf: { skuVariants },
    image,
    offers: {
      offers: [{ availability, price, listPrice }],
    },
  } = product;

  const outOfStock = useMemo(
    () => availability === "https://schema.org/OutOfStock",
    [availability]
  );

  return (
    <main data-fs-custom-product-details-main className={styles.container}>
      {outOfStock ? (
        <div className={styles.notifyMeContainer}>
          <button
            className={styles.notifyMeButton}
            onClick={() => setIsNotifyModalOpen(true)}
          >
            AVISE-ME
          </button>
          <NotifyMeModal
            isOpen={isNotifyModalOpen}
            onClose={() => setIsNotifyModalOpen(false)}
            product={product}
          />
        </div>
      ) : (
        <div data-buy-quantity>
          <QuantitySelector onChange={(value) => setQuantity(value)} />
          <AddToCartButton
            product={product}
            quantity={quantity}
            selectedItems={[]}
          />
        </div>
      )}
    </main>
  );
}

export default ProductDetailsSettings;
