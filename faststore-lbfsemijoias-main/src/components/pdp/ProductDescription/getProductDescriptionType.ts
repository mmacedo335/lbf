import { ProductDescriptionProps } from "./types";

export function getProductDescriptionType(
  item: Omit<ProductDescriptionProps, "title">
) {
  if (item.image && item.image.url) {
    return "imageCustom";
  }

  if (item.video) {
    return "videoCustom";
  }

  return null;
}
