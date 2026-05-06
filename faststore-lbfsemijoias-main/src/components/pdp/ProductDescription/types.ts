export interface ProductDescriptionProps {
  title: string;
  content: string;
  image?: ProductDescriptionImage;
  video?: string;
}

export interface CMSProductsDescriptionsProps {
  productId: string;
  firstDescription: Omit<ProductDescriptionProps, "title" | "content">;
  secondDescription: Omit<ProductDescriptionProps, "title" | "content">;
}

export interface ProductDescriptionImage {
  url: string;
  alt: string;
}

export interface DescriptionAssetProps {
  type: "imageCustom" | "videoCustom" | null;
  image?: ProductDescriptionImage;
  video?: string;
  contextImage: ProductDescriptionImage;
}

export interface DescriptionAssetTypeProps {
  type: "imageCustom" | "videoCustom" | null;
}
