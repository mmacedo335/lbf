export interface FlagContainerProps {
  product: {
    listPrice?: number;
    price?: number;
    collections?: CollectionProps[];
    flagHighLights?: Array<{
      id: string;
      name: string;
    }>;
    discountHighlights?: Array<{
      name: string;
    }>;
  };
  activeDiscountFlag?: boolean;
  activeCollectionFlag?: boolean;
}

export interface FlagPdpContainerProps extends FlagContainerProps {
  type?: "productImage" | "productName";
}

export interface DiscountFlagProps {
  listPrice: number;
  price: number;
}

export interface CollectionProps {
  id: string;
  name: string;
  highlight?: boolean;
}
