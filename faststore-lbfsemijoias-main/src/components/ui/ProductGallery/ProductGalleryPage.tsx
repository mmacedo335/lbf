import ProductGrid from "src/customizations/src/components/ui/ProductGrid";
import Sentinel from "src/sdk/search/Sentinel";

import { ProductCardProps } from "src/components/product/ProductCard";
import { memo } from "react";
import { useGalleryPage } from "src/sdk/product/usePageProductsQuery";
import { MasterDataProps } from "../../general/CountDownCollection/CountDownCollection";

interface Props {
  page: number;
  title: string;
  productCard?: Pick<ProductCardProps, "showDiscountBadge" | "bordered">;
  itemsPerPage: number;
  countdownTextCategory?: {
    textOne?: string;
    textTwo?: string;
  };
  resultMasterDataCountdowns?: MasterDataProps[];
}

function ProductGalleryPage({
  page,
  title,
  productCard,
  itemsPerPage,
  countdownTextCategory,
  resultMasterDataCountdowns,
}: Props) {
  const { data } = useGalleryPage(page);

  const products = data?.search?.products?.edges ?? [];

  return (
    <>
      <Sentinel
        products={products}
        page={page}
        pageSize={itemsPerPage}
        title={title}
      />
      <ProductGrid
        products={products}
        page={page}
        pageSize={itemsPerPage}
        productCard={productCard}
        countdownTextCategory={countdownTextCategory}
        resultMasterDataCountdowns={resultMasterDataCountdowns}
      />
    </>
  );
}

export default memo(ProductGalleryPage);
