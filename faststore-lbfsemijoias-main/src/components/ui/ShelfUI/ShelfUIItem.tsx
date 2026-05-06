import Image from "next/image";
import Link from "next/link";
import CardAddToCart from "../../general/AddToCartShelf/AddToCartShelf";
import { formatPrice } from "../../utils/formatPrice";
import FlagContainer from "../Flag/FlagContainer";
import style from "./ShelfUI.module.scss";
import { ProductNodeProps, ShelfProductProps } from "./types";
import {
  CountDownCollection,
  MasterDataProps,
} from "../../general/CountDownCollection/CountDownCollection";
import { getClosestMatchedCollection } from "../../utils/getClosestMatchedCollection";
import { useMemo } from "react";

const ShelfUIItem = ({
  aspectRatio,
  resultMasterDataCountdowns,
  countdownTextShelf,
  ...product
}: ProductNodeProps & { aspectRatio: number }) => {
  const productInfo: ShelfProductProps = {
    ...product,
    src: product.image[0].url,
    srcHover: product.image[1]?.url,
    url: `/${product.slug}/p`,
    alt: product.image[0].alternateName,
    title: product.isVariantOf.name,
    listPrice: product.offers.offers[0].listPrice,
    price: product.offers.offers[0].price,
    collections: product.collections ?? [],
    id: product.id,
  };

  return (
    <div key={product.slug} className={style.containerGridAllProducts}>
      {product.slug ? (
        <Link href={productInfo.url} data-shelf-product-all-links>
          <InsideBlock
            product={productInfo}
            aspectRatio={aspectRatio}
            resultMasterDataCountdowns={resultMasterDataCountdowns}
            countdownTextShelf={countdownTextShelf}
          />
        </Link>
      ) : (
        <InsideBlock
          product={productInfo}
          aspectRatio={aspectRatio}
          resultMasterDataCountdowns={resultMasterDataCountdowns}
          countdownTextShelf={countdownTextShelf}
        />
      )}
    </div>
  );
};

const InsideBlock = ({
  product,
  resultMasterDataCountdowns,
  countdownTextShelf,
  aspectRatio,
}: {
  product: ShelfProductProps;
  aspectRatio: number;
  resultMasterDataCountdowns?: MasterDataProps[];
  countdownTextShelf?: {
    textOne?: string;
    textTwo?: string;
  };
}) => {
  const difference = product.listPrice - product.price;

  const hasDifference = difference > 0;

  const flagProps = {
    listPrice: product.listPrice,
    price: product.price,
    collections: product.collections,
  };

  const closestMatch = getClosestMatchedCollection(
    product.collections,
    resultMasterDataCountdowns
  );

  const countdownCollection = closestMatch.find((collection) => {
    const dateInUTC = new Date(collection?.endDate ?? "0");
    const localTargetDate = dateInUTC.getTime() + 3 * 60 * 60 * 1000;

    return (
      collection?.showCountdown &&
      collection?.countdownOnProductCards &&
      localTargetDate > Date.now()
    );
  });

  const productPrices = (
    <>
      {hasDifference && (
        <p data-shelf-list-price>{formatPrice(product.listPrice)}</p>
      )}
      <p data-shelf-price>{formatPrice(product.price)}</p>
    </>
  );

  const availability = product.offers.offers[0].availability;

  const outOfStock = useMemo(
    () => availability === "https://schema.org/OutOfStock",
    [availability]
  );

  return (
    <>
      <div data-shelf-img-container>
        <FlagContainer product={flagProps} />
        <Image
          width={500}
          height={500}
          src={product.src}
          alt={product.alt}
          style={{
            width: "100%",
            height: "auto",
          }}
          data-shelf-img-nothover
        />
        <Image
          width={500}
          height={500}
          src={product.srcHover ? product.srcHover : product.src}
          alt={product.alt}
          style={{
            width: "100%",
            height: "auto",
          }}
          data-shelf-img-hover
        />
        <div data-shelf-buy-button>
          <CardAddToCart quantity={1} product={product}>
            Comprar
          </CardAddToCart>
        </div>
      </div>
      <div>
        {countdownCollection ? (
          <CountDownCollection
            key={countdownCollection.collectionId}
            text={countdownTextShelf?.textOne}
            textTwo={countdownTextShelf?.textTwo}
            endDate={countdownCollection.endDate}
          />
        ) : null}
      </div>
      <div data-shelf-infos>
        <p data-shelf-title>{product.title}</p>
        <div data-shelf-space></div>

        <div data-shelf-prices>
          {outOfStock ? (
            <p data-shelf-unavailable-product>esgotado</p>
          ) : (
            productPrices
          )}
        </div>
      </div>
    </>
  );
};

export default ShelfUIItem;
