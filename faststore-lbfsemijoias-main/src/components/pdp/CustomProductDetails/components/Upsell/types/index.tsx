interface ClusterHighlights {
  [key: string]: string;
}

interface ProductClusters {
  [key: string]: string;
}

interface SearchableClusters {
  [key: string]: string;
}

interface Image {
  imageId: string;
  imageLabel: string | null;
  imageTag: string;
  imageUrl: string;
  imageText: string;
  imageLastModified: string;
}

interface ReferenceId {
  Key: string;
  Value: string;
}

interface Item {
  itemId: string;
  name: string;
  nameComplete: string;
  complementName: string;
  ean: string;
  referenceId: ReferenceId[];
  measurementUnit: string;
  unitMultiplier: number;
  modalType: string | null;
  isKit: boolean;
  images: Image[];
  Tamanho: string[];
  Cor: string[];
  variations: string[];
  sellers: Seller[];
}

interface SpecificationField {
  id: number;
  name: string;
  isActive: boolean;
  position: number;
  type: string;
}

interface SkuSpecificationValue {
  id: string;
  name: string;
  position: number;
}

interface SkuSpecification {
  field: SpecificationField;
  values: SkuSpecificationValue[];
}

export interface SuggestionProduct {
  productId: string;
  productName: string;
  brand: string;
  brandId: number;
  brandImageUrl: string | null;
  linkText: string;
  productReference: string;
  productReferenceCode: string | null;
  categoryId: string;
  productTitle: string;
  metaTagDescription: string;
  releaseDate: string;
  clusterHighlights: ClusterHighlights;
  productClusters: ProductClusters;
  searchableClusters: SearchableClusters;
  categories: string[];
  categoriesIds: string[];
  link: string;
  "Tabela de medidas Mobile": string[];
  Cores: string[];
  Coleção: string[];
  Tipo: string[];
  Características: string[];
  Especificações: string[];
  allSpecifications: string[];
  allSpecificationsGroups: string[];
  description: string;
  items: Item[];
  skuSpecifications: SkuSpecification[];
}

interface Installment {
  Value: number;
  InterestRate: number;
  TotalValuePlusInterestRate: number;
  NumberOfInstallments: number;
  PaymentSystemName: string;
  PaymentSystemGroupName: string;
  Name: string;
}

interface SellerMerchantInstallment {
  id: string;
  count: number;
  hasInterestRate: boolean;
  interestRate: number;
  value: number;
  total: number;
}

interface InstallmentOption {
  count: number;
  hasInterestRate: boolean;
  interestRate: number;
  value: number;
  total: number;
  sellerMerchantInstallments: SellerMerchantInstallment[];
}

interface PaymentOption {
  paymentSystem: string;
  bin: string | null;
  paymentName: string;
  paymentGroupName: string;
  value: number;
  installments: InstallmentOption[];
}

interface PaymentSystem {
  id: number;
  name: string;
  groupName: string;
  validator: string | null;
  stringId: string;
  template: string;
  requiresDocument: boolean;
  isCustom: boolean;
  description: string | null;
  requiresAuthentication: boolean;
  dueDate: string;
  availablePayments: string[] | null;
}

interface CommertialOffer {
  DeliverySlaSamplesPerRegion: Record<
    string,
    { DeliverySlaPerTypes: string[]; Region: string | null }
  >;
  Installments: Installment[];
  DiscountHighLight: string[];
  GiftSkuIds: string[];
  Teasers: string[];
  PromotionTeasers: string[];
  BuyTogether: string[];
  ItemMetadataAttachment: string[];
  Price: number;
  ListPrice: number;
  PriceWithoutDiscount: number;
  FullSellingPrice: number;
  RewardValue: number;
  PriceValidUntil: string;
  AvailableQuantity: number;
  IsAvailable: boolean;
  Tax: number;
  DeliverySlaSamples: {
    DeliverySlaPerTypes: string[];
    Region: string | null;
  }[];
  GetInfoErrorMessage: string | null;
  CacheVersionUsedToCallCheckout: string;
  PaymentOptions: {
    installmentOptions: PaymentOption[];
    paymentSystems: PaymentSystem[];
    payments: string[];
    giftCards: string[];
    giftCardMessages: string[];
    availableAccounts: string[];
    availableTokens: string[];
  };
}

interface Seller {
  sellerId: string;
  sellerName: string;
  addToCartLink: string;
  sellerDefault: boolean;
  commertialOffer: CommertialOffer;
}
