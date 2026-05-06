import React from "react";

import styles from "./ItemTogether.module.scss";
import ProductPrice from "../../ProductPrice";
import Image from "next/image";
import { formatPrice } from "../../../../../utils/formatPrice";
import DropDown from "./SkuSelectors/DropDown";

import { AddToCartButton } from "../../AddToCartButton";
import { QuantitySelector } from "@faststore/ui";
import { PropsItemTogetherLayout } from "../types";

export default function MobileLayout({
  currentProduct,
  setIsOpenModal,
  setMainImage,
  mainProductImage,
  optionsSize,
  preselectedSize,
  optionsColor,
  preselectedColor,
  quantity,
  setQuantity,
  setToastProducts,
  handleChangeSize,
}: PropsItemTogetherLayout) {
  const currentQuantity = quantity[currentProduct?.id] ?? 1;
  const { listPrice, price } = currentProduct.offers.offers[0];

  const hasDiferenceInPrice = price - listPrice !== 0;
  return (
    <div data-fs-mobile-section>
      <div data-main-infos-mobile-together>
        <button onClick={() => setIsOpenModal(true)} className={styles.image}>
          <Image
            src={currentProduct.image[0].url ?? ""}
            alt={currentProduct.image[0].alternateName ?? ""}
            width={180}
            height={180}
            onMouseOver={() => setMainImage(currentProduct.image[0].url)}
            onMouseLeave={() => setMainImage(mainProductImage ?? "")}
            data-fs-item-together
          />
        </button>
        <div>
          <p data-fs-productname>{currentProduct.isVariantOf.name}</p>
          {hasDiferenceInPrice ? (
            <p data-fs-price-container>
              De:
              <span data-fs-from>
                {formatPrice(
                  currentProduct.offers.offers[0].listPrice * currentQuantity
                )}
              </span>{" "}
              Por:
              <span data-fs-to>{formatPrice(price * currentQuantity)}</span>
            </p>
          ) : (
            <ProductPrice
              value={price * currentQuantity}
              listPrice={
                currentProduct.offers.offers[0].listPrice * currentQuantity
              }
              formatter={formatPrice}
            />
          )}
        </div>
      </div>
      <div className={styles.details}>
        <div className={styles.SKUoptions}>
          <DropDown
            options={optionsSize}
            preselectedOption={preselectedSize}
            onChange={handleChangeSize}
          />
          <DropDown
            options={optionsColor}
            preselectedOption={preselectedColor}
            isColor={preselectedColor}
            hasArrow={false}
            hasClick={false}
          />
        </div>
        <div data-buy-quantity>
          <QuantitySelector onChange={setQuantity} initial={currentQuantity} />
          <AddToCartButton
            dontOpenCart
            callbackOnClick={() =>
              setToastProducts([
                {
                  name: currentProduct.isVariantOf.name,
                  image: currentProduct.image,
                },
              ])
            }
            product={currentProduct}
            quantity={currentQuantity}
            selectedItems={[]}
            text="ADICIONAR AO CARRINHO"
          />
        </div>
      </div>
    </div>
  );
}
