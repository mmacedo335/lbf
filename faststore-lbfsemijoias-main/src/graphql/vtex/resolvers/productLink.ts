import type { StoreProductRoot } from "@faststore/core/api";

export const productLink = (root: StoreProductRoot) => {
  return root.isVariantOf.link;
};
