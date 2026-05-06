import { HTMLAttributes, useEffect, useState } from "react";

import { SkuSelectorProps } from "@faststore/ui";
import NextLink from "next/link";

import { Image } from "src/components/ui/Image";

import SkuSelector from "../SkuSelector";

import styles from "../Selectors.module.scss";
import { BySimilar } from "../BySimilar/BySimilarQuickView";
import MeasureTable, { ImageProps } from "../../../MeasureTable/MeasureTable";
import { ProductDetailsFragment_ProductFragment } from "@generated/graphql";

export type SkuVariantsByName = Record<
  string,
  Array<{ alt: string; label: string; value: string; src?: string }>
>;

interface Props extends HTMLAttributes<HTMLDivElement> {
  /**
   * Maps property value combinations to their respective SKU's slug
   */
  slugsMap: Record<string, string>;
  /**
   * Available options for each varying SKU property, taking into account the `dominantVariantName` property.
   */
  availableVariations: SkuVariantsByName;
  /**
   * SKU property values for the current SKU.
   */
  activeVariations: Record<string, string>;

  product: ProductDetailsFragment_ProductFragment;
}

const ImageComponent: SkuSelectorProps["ImageComponent"] = ({
  src,
  alt,
  ...otherProps
}) => <Image src={src} alt={alt} width={34} height={34} loading="lazy" {...otherProps} />;

function Selectors({
  slugsMap,
  activeVariations,
  availableVariations,
  product,
  ...otherProps
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  if (!availableVariations || Object.keys(availableVariations).length === 0) {
    return <></>;
  }

  return (
    <section className={styles.selectorsContainer} {...otherProps}>
      <BySimilar data={product} />
      <SkuSelector
        ImageComponent={ImageComponent}
        skuPropertyName={"Cor"}
        availableVariations={availableVariations}
        activeVariations={activeVariations}
        slugsMap={slugsMap}
        linkProps={{
          as: NextLink,
          legacyBehavior: false,
        }}
      />
    </section>
  );
}

export default Selectors;
