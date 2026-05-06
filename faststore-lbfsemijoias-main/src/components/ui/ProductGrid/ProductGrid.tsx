import type { ClientManyProductsQueryQuery } from "@generated/graphql";
import { memo } from "react";
import ProductGridSkeleton from "src/components/skeletons/ProductGridSkeleton";

import ShelfUIGrid from "src/customizations/src/components/ui/ShelfUI/ShelfUIGrid";

import styles from "./ProductGrid.module.scss";
import { ProductCardProps } from "src/components/product/ProductCard";
import { MasterDataProps } from "../../general/CountDownCollection/CountDownCollection";

interface Props {
  products: ClientManyProductsQueryQuery["search"]["products"]["edges"];
  page: number;
  pageSize: number;
  productCard?: Pick<ProductCardProps, "showDiscountBadge" | "bordered">;
  countdownTextCategory?: {
    textOne?: string;
    textTwo?: string;
  };
  resultMasterDataCountdowns?: MasterDataProps[];
}

const DEFAULT_OPTIONS = {
  itemsPerPage: 5,
  minHeight: 280,
  aspectRatio: 1000 / 1000,
  gap: 24,
};

function ProductGrid({
  products,
  countdownTextCategory,
  resultMasterDataCountdowns,
}: Props) {
  const loading = products.length === 0;

  return (
    <ProductGridSkeleton
      aspectRatio={DEFAULT_OPTIONS.aspectRatio}
      loading={loading}
    >
      <ShelfUIGrid
        products={products}
        arrows={false}
        autoPlay={0}
        stopAutoplayOnClick={false}
        dots={false}
        classCustom="shelf-grid"
        options={{
          itemsPerPage: DEFAULT_OPTIONS.itemsPerPage,
          minHeight: DEFAULT_OPTIONS.minHeight,
          aspectRatio: DEFAULT_OPTIONS.aspectRatio,
          gap: DEFAULT_OPTIONS.gap,
        }}
        countdownTextShelf={countdownTextCategory}
        resultMasterDataCountdowns={resultMasterDataCountdowns}
      />
    </ProductGridSkeleton>
  );
}

export default memo(ProductGrid);
