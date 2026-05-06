import { useEffect, useState } from "react";
import { Button } from "@faststore/ui";

import styles from "./AddToWishlist.module.scss";
import { useWishlist } from "../hooks/useWishlist";
import { useSession } from "src/sdk/session";
import { ProductVariant } from "src/customizations/src/typings/wishlist";

interface ProductFull extends ProductVariant {
  id: string;
}

const WISHLIST_NAME = "Minha Lista";

function AddToWishlist({
  product,
  showWishlistToast,
}: {
  product: ProductFull;
  showWishlistToast: (value: boolean) => void;
}) {
  const { lists, revalidate, loading, addToList, createList, removeFromList } =
    useWishlist();
  const [isShareActive, setIsShareActive] = useState(
    !!lists[0]?.products?.find((prod) => String(prod?.ID) === product.id)
  );
  const [loadingState, setLoadingState] = useState(false);
  const { person } = useSession();

  const isLoading = loading || loadingState;

  const openModal = () => {
    showWishlistToast(true);

    setTimeout(() => {
      showWishlistToast(false);
    }, 4000);

    void revalidate();
  };

  useEffect(() => {
    if (!!lists[0]?.products?.find((prod) => String(prod?.ID) === product.id))
      setIsShareActive(true);
  }, [lists.length]);

  async function handleClickWishListButton() {
    if (!person?.id) {
      openModal();
      return;
    }

    setLoadingState(true);

    try {
      if (lists.length === 0) {
        createList(WISHLIST_NAME, [product]);
        return;
      }

      const hasProduct = !!lists[0]?.products?.find(
        (prod) => String(prod?.ID) === product.id
      );

      if (!hasProduct) {
        await addToList([product]);
        setIsShareActive(true);
      } else {
        await removeFromList([product.id]);
        setIsShareActive(false);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingState(false);
    }
  }

  return <></>;
}

export default AddToWishlist;
