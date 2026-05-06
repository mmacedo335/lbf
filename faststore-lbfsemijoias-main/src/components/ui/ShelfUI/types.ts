import { EmblaOptionsType } from "embla-carousel";
import { ProductsQueryVariablesProps } from "./ProductsQueryVariablesProps";
import { CollectionProps } from "../../ui/Flag/types";
import { MasterDataProps } from "../../general/CountDownCollection/CountDownCollection";

export interface ShelfPropsUI extends Partial<ProductsQueryVariablesProps> {
  products: ProductsProps[];
  arrows: boolean;
  autoPlay: number;
  stopAutoplayOnClick: boolean;
  dots: boolean;
  classCustom: string;
  collection?: string;
  order?: Sort;
  options: EmblaOptionsType & {
    itemsPerPage: number;
    minHeight: number;
    aspectRatio: number;
    gap: number;
  };
  countdownTextShelf?: {
    textOne?: string;
    textTwo?: string;
  };
  resultMasterDataCountdowns?: MasterDataProps[];
}

export type Sort =
  | "discount_desc"
  | "name_asc"
  | "name_desc"
  | "orders_desc"
  | "price_asc"
  | "price_desc"
  | "release_desc"
  | "score_desc";

export interface ShelfProductProps
  extends Partial<ProductsQueryVariablesProps> {
  src: string;
  srcHover: string;
  id: string;
  url: string;
  alt: string;
  title: string;
  listPrice: number;
  price: number;
  collections: CollectionProps[];
  gtin: string;
  offers: {
    lowPrice: number;
    offers: Array<{
      availability: string;
      price: number;
      listPrice: number;
      seller: { identifier: string };
    }>;
  };
  isVariantOf: { productGroupID: string; name: string };
  availableInstallments: Array<{
    installmentPaymentSystemName: string;
    installmentValue: number;
    installmentInterest: number;
    installmentNumber: number;
  } | null> | null;
}

export interface ProductsProps {
  node: ProductNodeProps;
}

export interface ProductNodeProps {
  additionalProperty: any[];
  brand: {
    brandName: string;
    name: string;
  };
  collections: CollectionProps[];
  gtin: string;
  image: {
    alternateName: string;
    url: string;
  }[];
  isVariantOf: {
    name: string;
    productGroupID: string;
  };
  name: string;
  offers: ProductOffers;
  id: string;
  sku: string;
  slug: string;
  resultMasterDataCountdowns?: MasterDataProps[];
  countdownTextShelf?: {
    textOne?: string;
    textTwo?: string;
  };
  availableInstallments: Array<{
    installmentPaymentSystemName: string;
    installmentValue: number;
    installmentInterest: number;
    installmentNumber: number;
  } | null> | null;
}

export interface ProductOffers {
  lowPrice: number;
  offers: {
    availability: string;
    listPrice: number;
    price: number;
    quantity: number;
    seller: { identifier: string };
  }[];
}
