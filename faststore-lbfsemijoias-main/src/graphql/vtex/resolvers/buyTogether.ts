import type { GraphQLResolveInfo } from "graphql";

import { type Resolver } from "@faststore/api";
import type { StoreOfferRoot } from "@faststore/core/api";

import { vtexApiRequest } from "../utils/vtexApiRequest";

const buyTogetherItems: Resolver<StoreOfferRoot> = async (
  root,
  _args,
  ctx,
  _info: GraphQLResolveInfo
) => {
  const itemId = root.product.isVariantOf.productId;

  const products = await vtexApiRequest<{ productId: string }[]>(
    `/api/catalog_system/pub/products/crossselling/showtogether/${itemId}`
  );
  const query = `product:${products
    .map((x: { productId: string }) => x.productId)
    .join(";")}`;

  const searchArgs = {
    page: 0,
    count: 10,
    query: query,
    selectedFacets: [] as any,
  };

  const productSearch = await ctx.clients.search.products(searchArgs);

  const skus = productSearch.products
    .map((product) => {
      return product.items[0] && enhanceSku(product.items[0], product);
    })
    .filter((sku) => !!sku);

  return skus;
};

const buyTogetherResolver = {
  StoreOffer: {
    buyTogetherItems,
  },
};

export const enhanceSku = (item: Record<string, any>, product: unknown) => ({
  ...item,
  isVariantOf: product,
});

export default buyTogetherResolver;
