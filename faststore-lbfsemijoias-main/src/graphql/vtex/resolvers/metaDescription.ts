import type { StoreProductRoot } from "@faststore/core/api";

import { vtexApiRequest } from "../utils/vtexApiRequest";

type CatalogProduct = {
  metaTagDescription?: string;
  description?: string;
};

export const metaDescription = async (root: StoreProductRoot) => {
  const cached = (root as unknown as { __metaDescription?: string | null })
    .__metaDescription;

  if (cached !== undefined) {
    return cached;
  }

  const metaTagDescription = root.isVariantOf?.metaTagDescription?.trim();

  if (metaTagDescription) {
    (root as unknown as { __metaDescription?: string | null }).__metaDescription =
      metaTagDescription;
    return metaTagDescription;
  }

  const productId = root.isVariantOf?.productId;

  if (!productId) {
    (root as unknown as { __metaDescription?: string | null }).__metaDescription =
      null;
    return null;
  }

  try {
    const [product] = await vtexApiRequest<CatalogProduct[]>(
      `/api/catalog_system/pub/products/search/?fq=productId:${productId}`,
    );  


    const fallback =
      product?.metaTagDescription?.trim() || product?.description?.trim();

    const result = fallback || null;
    (root as unknown as { __metaDescription?: string | null }).__metaDescription =
      result;
    return result;
  } catch (error) {
    (root as unknown as { __metaDescription?: string | null }).__metaDescription =
      null;
    return null;
  }
};
