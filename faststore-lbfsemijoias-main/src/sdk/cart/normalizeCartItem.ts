import { CartItem } from "src/sdk/cart";

export function normalizeCartItem(item: CartItem): CartItem {
  if (!item?.itemOffered?.additionalProperty) {
    return item;
  }

  const normalizedAdditionalProperty = item.itemOffered.additionalProperty.map(
    (prop: any) => ({
      ...prop,
      valueReference: prop.valueReference || "SELF",
    })
  );

  return {
    ...item,
    itemOffered: {
      ...item.itemOffered,
      additionalProperty: normalizedAdditionalProperty,
    },
  };
}

export function normalizeCartItems(items: CartItem[]): CartItem[] {
  return items.map(normalizeCartItem);
}
