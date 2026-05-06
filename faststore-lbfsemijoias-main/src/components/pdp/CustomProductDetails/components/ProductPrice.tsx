import React, { forwardRef, useMemo } from "react";

import { Price, type ProductPriceProps } from "@faststore/ui";

import styles from "./ProductPrice.module.scss";

const ProductPrice = forwardRef<HTMLDivElement, ProductPriceProps>(
  function ProductCard(
    { testId = "fs-product-price", value, listPrice, formatter, ...otherProps },
    ref
  ) {
    const listingPrice = listPrice ?? 0;
    const sellingPrice = value ?? 0;

    const discount = 100 * (1 - sellingPrice / listingPrice);

    return (
      <div
        ref={ref}
        data-testid={testId}
        className={styles.productPriceContainer}
        {...otherProps}
        data-fs-price-container
      >
        {sellingPrice !== listingPrice && listingPrice !== 0 ? (
          <>
            <div data-fs-price-container-first-col>
              <Price
                value={listingPrice}
                // formatter={formatter}
                formatter={function useIntlFormatter(price) {
                  const formattedPrice = new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(price);

                  return formattedPrice;
                }}
                testId="list-price"
                data-value={listingPrice}
                variant="listing"
                SRText="Original price:"
              />
              <div data-fs-listing-discount>
                <Price
                  value={sellingPrice}
                  // formatter={formatter}
                  formatter={function useIntlFormatter(price) {
                    const formattedPrice = new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(price);

                    return formattedPrice;
                  }}
                  testId="price"
                  data-value={sellingPrice}
                  variant="spot"
                  SRText="Price:"
                  data-fs-price-highlight
                />
              </div>
            </div>
          </>
        ) : (
          <Price
            value={sellingPrice}
            formatter={function useIntlFormatter(price) {
              const formattedPrice = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(price);

              return formattedPrice;
            }}
            testId="price"
            data-value={sellingPrice}
            variant="spot"
            SRText="Price:"
          />
        )}
      </div>
    );
  }
);

export default ProductPrice;
