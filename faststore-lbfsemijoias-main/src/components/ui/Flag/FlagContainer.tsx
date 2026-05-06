import CollectionFlag from "./CollectionFlag";
import DiscountFlag from "./DiscountFlag";
import style from "./Flag.module.scss";
import { FlagContainerProps } from "./types";

const FlagContainer = ({
  product,
  activeDiscountFlag = true,
  activeCollectionFlag = true,
}: FlagContainerProps) => {
  const collections = product.flagHighLights
    ? product.flagHighLights
    : product.collections;

  if (!collections) {
    return <></>;
  }

  return (
    <div data-fs-flag-absolute className={`${style.flagContainerAbsolute}`}>
      <div data-fs-flag-container>
        {/* -- */}
        {product.listPrice &&
        product.price &&
        activeDiscountFlag &&
        product.listPrice > product.price ? (
          <DiscountFlag listPrice={product.listPrice} price={product.price} />
        ) : (
          <></>
        )}

        {activeCollectionFlag &&
          collections?.map((collection) => (
            <CollectionFlag key={collection.id} {...collection} />
          ))}
      </div>
    </div>
  );
};

export default FlagContainer;
