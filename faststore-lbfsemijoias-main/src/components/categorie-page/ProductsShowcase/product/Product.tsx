import Image from "next/image";
import React, { useState } from "react";
import { useProductQuery } from "src/sdk/product/useProductQuery";
import { formatPrice } from "../../../utils/formatPrice";
import VariantSelector from "./VariantSelector";
import { QuantitySelector } from "@faststore/ui";
import { ClientManyProductsQueryQuery } from "@generated/graphql";

import styles from "./Product.module.scss";
import Link from "next/link";
import { AddToCartButton } from "../../../pdp/CustomProductDetails/components/AddToCartButton";

export default function ProductItem({
  product: productProp,
}: {
  product: ClientManyProductsQueryQuery["search"]["products"]["edges"]["0"];
}) {
  const [selectedProductId, setSelectedProductId] = useState(
    productProp.node.id
  );
  const { data, isValidating } = useProductQuery(selectedProductId);
  const [quantity, setQuantity] = useState(1);

  const product = data?.product;

  if (!product) {
    return <></>;
  }

  return (
    <div className={styles.container}>
      <aside>
        {isValidating ? (
          <div data-skeleton data-skeleton-image></div>
        ) : (
          <Image
            src={product?.image[0].url ?? ""}
            alt={product?.image[0].alternateName ?? ""}
            width={200}
            height={200}
          />
        )}
      </aside>
      <div data-product-infos>
        {isValidating ? (
          <div data-skeleton data-skeleton-name></div>
        ) : (
          <div>
            <Link href={product?.productLink ?? "/"} data-product-link>
              <p data-product-name>{product?.isVariantOf.name}</p>
            </Link>
            <p data-product-price>
              {formatPrice(product?.offers.offers[0].price)}
            </p>
          </div>
        )}
        <div data-product-variant>
          <VariantSelector
            product={product}
            setSelectedProductId={setSelectedProductId}
          />
        </div>
        <div data-product-buy>
          <QuantitySelector onChange={(value) => setQuantity(value)} />
          <AddToCartButton
            product={product}
            quantity={quantity}
            selectedItems={[]}
            text="Adicionar ao Carrinho"
          />
        </div>
      </div>
    </div>
  );
}
