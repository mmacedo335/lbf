import React from "react";
import styles from "./ProductsShowcase.module.scss";
import Product from "./product/Product";
import { StoreSort } from "@generated/graphql";
import { useProductsQuery } from "@faststore/core";

export default function ProductsShowcase({
  value = "142",
  key = "productClusterIds",
  sort,
  first,
}: {
  key?: string;
  value?: string;
  sort?: StoreSort;
  first?: number;
}) {
  const products = useProductsQuery({
    selectedFacets: [{ key, value }],
    sort,
    first,
  })?.search.products.edges;

  return (
    <div className={styles.container + " container"}>
      {products?.map((product) => (
        <Product product={product} />
      ))}
    </div>
  );
}
