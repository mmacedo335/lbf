import styles from "./CartSlider.module.scss";
import { useCart, type Cart } from "src/sdk/cart";
import CartCollection from "./CartCollection";
import { useProductsQuery } from "@faststore/core";
import { useMemo, useState, useEffect } from "react";

function CartSlider() {
  const { items, gifts, totalUniqueItems, isValidating, subTotal, total } =
    useCart();

  const [persistedCollectionValue, setPersistedCollectionValue] = useState("");

  const collectionValue = useMemo(() => {
    if (!items || items.length === 0) return "";

    for (const item of items) {
      const additionalProperties = (item.itemOffered?.isVariantOf as any)
        ?.additionalProperty;

      if (!Array.isArray(additionalProperties)) continue;

      const collectionProp = additionalProperties.find(
        (prop) => prop.name === "Campo de coleção"
      );

      if (collectionProp?.value) {
        return collectionProp.value;
      }
    }

    return "";
  }, [items]);

  useEffect(() => {
    if (collectionValue) {
      setPersistedCollectionValue(collectionValue);
    }
  }, [collectionValue]);

  useEffect(() => {
    if (!items || items.length === 0) {
      setPersistedCollectionValue("");
    }
  }, [items]);

  const valueToUse =
    collectionValue || (items?.length > 0 ? persistedCollectionValue : "");

  const selectedFacets = [{ key: "productClusterIds", value: valueToUse }];

  const data = useProductsQuery({
    first: 12,
    selectedFacets,
  });

  const products2 = data?.search?.products?.edges ?? [];

  if (!valueToUse) {
    return null;
  }

  return (
    <section className={styles.container_cart_slider}>
      <span className={styles.title_cart_slider}>Você também pode gostar</span>
      <CartCollection products={products2 as any} />
    </section>
  );
}

export default CartSlider;
