import storeConfig from "../../discovery.config";
import { useCart } from "src/sdk/cart";

export const useCheckoutButtonCustom = () => {
  const { isValidating, id } = useCart();

  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (!isValidating) {
      window.location.href = `/checkout/?orderFormId=${id}`;
    }
  };

  return {
    onClick,
    disabled: isValidating,
    "data-testid": "checkout-button",
  };
};