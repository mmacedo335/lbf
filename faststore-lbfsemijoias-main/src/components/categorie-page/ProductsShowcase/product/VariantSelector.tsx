import { useProductsQuery } from "@faststore/core";
import { ClientProductQueryQuery } from "@generated/graphql";
import React, { useState } from "react";
import SkuSelector from "../../../pdp/CustomProductDetails/components/SkuSelector";

import styles from "./VariantSelector.module.scss";

export default function VariantSelector({
  product,
  setSelectedProductId,
}: {
  product: ClientProductQueryQuery["product"];
  setSelectedProductId: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [isOpenDropdown, setIsOpenDropdown] = useState(false);
  const similar = useProductsQuery({
    selectedFacets: [
      { key: "similars", value: product.isVariantOf.productGroupID ?? "" },
    ],
    first: 10,
    after: "0",
  });
  const selectedSize = product.additionalProperty.find(
    (prop) => prop.name === "Tamanho"
  )?.value;
  const availableSizes = similar?.search.products.edges.map(
    ({ node }) =>
      node.additionalProperty.find(({ name }) => name === "Tamanho")?.value
  );

  const allSizes = [selectedSize];

  if (availableSizes) {
    allSizes.push(...availableSizes);
  }

  const availableVariations =
    product.isVariantOf.skuVariants?.availableVariations;
  const activeVariations = product.isVariantOf.skuVariants?.activeVariations;
  const slugsMap = product.isVariantOf.skuVariants?.slugsMap;

  if (!availableVariations || Object.keys(availableVariations).length === 0) {
    return <></>;
  }

  return (
    <div className={styles.container}>
      <button onClick={() => setIsOpenDropdown(!isOpenDropdown)}>
        <p>Selecione um tamanho</p>
      </button>
      {isOpenDropdown ? (
        <div data-size-selector>
          {allSizes?.map((size) => {
            return (
              <button
                className={size === selectedSize ? styles.selected : ""}
                onClick={() => {
                  const id = similar?.search.products.edges.find(
                    ({ node }) =>
                      node.additionalProperty.find(
                        ({ name }) => name === "Tamanho"
                      )?.value === size
                  )?.node.id;
                  setSelectedProductId(id ?? product.id);
                }}
              >
                <p>{size}</p>
              </button>
            );
          })}
        </div>
      ) : null}
      <div data-color-selector>
        <SkuSelector
          skuPropertyName={"Cor"}
          availableVariations={availableVariations}
          activeVariations={activeVariations}
          slugsMap={slugsMap}
          hasName
          isPLP
        />
      </div>
    </div>
  );
}
