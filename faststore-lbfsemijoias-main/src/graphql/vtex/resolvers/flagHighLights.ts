import type { StoreProductRoot } from "@faststore/core/api";

export const flagHighLights = (root: StoreProductRoot) => {
  return root.isVariantOf.clusterHighlights;
};
