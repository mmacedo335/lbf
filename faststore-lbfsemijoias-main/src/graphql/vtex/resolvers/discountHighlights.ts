import type { StoreProductRoot } from "@faststore/core/api";

export interface CommertialOffer {
    DiscountHighLight: any[];
}

export interface CorrectedCommertialOffer extends Omit<CommertialOffer, 'DiscountHighLight'> {
    discountHighlights?: any[];
}

export const discountHighlights = (root: StoreProductRoot) => {
  return (root.sellers[0].commertialOffer as CorrectedCommertialOffer).discountHighlights;
};
