import CollectionFlag from "./CollectionFlag";
import DiscountFlag from "./DiscountFlag";
import style from "./Flag.module.scss";
import { FlagPdpContainerProps } from "./types";

const FlagPdpContainer = ({
  product,
  activeDiscountFlag = true,
  activeCollectionFlag = true,
  type = "productImage",
}: FlagPdpContainerProps) => {
  const collections = product.flagHighLights
    ? product.flagHighLights
    : product.collections;

  const discountHighlights = product.discountHighlights;

  if (!collections) {
    return <></>;
  }

  return (
    <div
      className={`${
        type !== "productImage"
          ? style.flagContainerRelativePDP
          : style.flagContainerAbsolutePDP
      }`}
    >
      <div data-fs-flag-container>
        {product.listPrice &&
          product.price &&
          activeDiscountFlag &&
          product.listPrice > product.price && (
            <DiscountFlag listPrice={product.listPrice} price={product.price} />
          )}

        {type === "productName" && activeCollectionFlag &&
          collections?.map((collection) => (
            <CollectionFlag key={collection.id} {...collection} />
          ))}

        {type === "productImage" &&discountHighlights &&
          discountHighlights.map((discount, index) => (
            <CollectionFlag
              key={index}
              id={index.toString()}
              name={discount.name}
              highlight={true}
            />
          ))}
      </div>
    </div>
  );
};

export default FlagPdpContainer;
