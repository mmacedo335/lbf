import {
  ClientProductFragment,
  ClientProductQueryQuery,
  ServerProductQueryQuery,
} from "@generated/graphql";

export type ProductDataProps = ServerProductQueryQuery &
  ClientProductQueryQuery["product"] &
  ClientProductFragment;

export function getDescriptionAndCharacteristics(data: ProductDataProps) {
  const description = data.product.description;
  const characteristics: string =
    data.product.isVariantOf.additionalProperty &&
    data.product.isVariantOf.additionalProperty.filter(
      (item: { name: string }) => item.name === "Características"
    )[0]?.value;

  const hasIframe = data.product.isVariantOf.additionalProperty.find(
    (variant) => variant.name === "Vídeo pdp"
  );
  const informations = characteristics
    ? [description, characteristics]
    : [description];

  return { informations, hasIframe };
}
