import { usePDP } from "@faststore/core";
import { gql } from "@generated/gql";
import {
  GetBuyTogetherItemsQuery,
  GetBuyTogetherItemsQueryVariables,
  ProductDetailsFragment_ProductFragment,
} from "@generated/graphql";

import { useQuery } from "src/sdk/graphql/useQuery";

import Image from "next/image";
import {
  createContext,
  memo,
  MouseEventHandler,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cartStore } from "src/sdk/cart";
import { formatPrice } from "../../../../utils/formatPrice";
import styles from "./BuyTogether.module.scss";

import ItemTogether from "./ItemTogether/ItemTogether";
import ToastAddCart from "./ToastAddCart";
import {
  BuyTogetherContextProps,
  BuyTogetherProps,
  ToastProduct,
} from "./types";

export const BuyTogetherContext = createContext({} as BuyTogetherContextProps);

function BuyTogether({
  defaultConfigs = [],
  specificConfigs = [],
}: BuyTogetherProps) {
  const { data } = usePDP();
  const product = data?.product;
  const itemId = product?.id;

  let currentConfigs = defaultConfigs;

  currentConfigs = useMemo(
    () =>
      currentConfigs.map((config) => {
        const specificTermFound = specificConfigs.find(({ id, term }) => {
          return id === itemId && config.term === term;
        });
        if (specificTermFound) return specificTermFound;

        return config;
      }),
    [currentConfigs.length]
  );

  const bannerLink = product?.isVariantOf.additionalProperty
    .find((prop) => prop.name === "Banner complete seu sonho")
    ?.value.toLowerCase();
  const bannerCompleteSeuSonho = bannerLink
    ? bannerLink
    : product?.image[0].url;

  const [mainImage, setMainImage] = useState<string | undefined>(
    bannerCompleteSeuSonho
  );

  const [toastProducts, setToastProducts] = useState<ToastProduct[]>([]);
  const [similarQuantity, setSimilarQuantity] = useState<Record<
    string,
    number
  > | null>(null);
  const [similarSelectedProduct, setSimilarSelectedProduct] = useState<
    Record<string, ProductDetailsFragment_ProductFragment>
  >({});

  const { data: productWithBuyTogether, isValidating } = useQuery<
    GetBuyTogetherItemsQuery,
    GetBuyTogetherItemsQueryVariables
  >(query, { itemId: itemId ?? "" }, { doNotRun: !itemId });

  const {
    product: {
      offers: {
        offers: [{ buyTogetherItems: products }],
      },
    },
  } = productWithBuyTogether ?? {
    product: { offers: { offers: [{ buyTogetherItems: [] }] } },
  };

  const initialProducts: any = useMemo(
    () =>
      products?.reduce(
        (acc: any, sku: any) => ({ ...acc, [sku.id ?? ""]: sku }),
        {
          [product?.id ?? ""]:
            product as ProductDetailsFragment_ProductFragment,
        }
      ) ?? { [product?.id ?? ""]: product },
    [products]
  );

  useEffect(() => {
    const initialState = Object.values(initialProducts).reduce(
      (acc: any, productArr: any) => {
        const foundConfig = currentConfigs.find((config) =>
          productArr.isVariantOf.name
            .toLowerCase()
            .includes(config.term.toLowerCase())
        );
        const quantity = foundConfig ? foundConfig.quantity : 1;

        return {
          ...acc,
          [productArr.id]: quantity,
        };
      },
      {
        [product?.id ?? ""]: 1,
      }
    );
    setSimilarQuantity(initialState as any);

    const initialSizes = Object.values(initialProducts).reduce(
      (acc: any, productArr: any) => ({
        ...acc,
        [productArr.id]: initialProducts[productArr.id] ?? productArr,
      }),
      { [product?.id ?? ""]: initialProducts[product?.id ?? ""] ?? product }
    );
    setSimilarSelectedProduct(
      initialSizes as Record<string, ProductDetailsFragment_ProductFragment>
    );
  }, [productWithBuyTogether]);

  const memoizedProps = useMemo(
    () => ({
      bannerCompleteSeuSonho,
      toastProducts,
      setToastProducts,
      setMainImage,
      similarQuantity,
      setSimilarQuantity,
    }),
    [
      bannerCompleteSeuSonho,
      toastProducts,
      setToastProducts,
      setMainImage,
      similarQuantity,
      setSimilarQuantity,
    ]
  );

  if (!productWithBuyTogether || !product || isValidating || !similarQuantity) {
    return <></>;
  }

  const handleClick: MouseEventHandler<HTMLButtonElement> = () => {
    const toastProducts: ToastProduct[] = [
      { name: product.isVariantOf.name, image: product.image },
    ];

    Object.values(initialProducts).forEach((similar: any) => {
      const item = similarSelectedProduct[similar.id];
      const { listPrice, price, seller } = item.offers.offers[0];
      cartStore.addItem({
        quantity: similarQuantity[item.id],
        itemOffered: item,
        listPrice,
        price,
        listPriceWithTaxes: listPrice,
        priceWithTaxes: price,
        seller,
      });
      toastProducts.push({ name: item.isVariantOf.name, image: item.image });
    });
    setToastProducts(toastProducts);
  };

  const prices =
    products.map((value) => {
      return (
        similarSelectedProduct[value.id]?.offers?.offers?.[0].listPrice *
        similarQuantity[value?.id]
      );
    }) ?? [];

  prices.push(
    product.offers?.offers?.[0].listPrice * similarQuantity[product.id]
  );

  const pricesSummary =
    prices.length > 1 ? prices.reduce((value, next) => value + next) : 0;

  return products?.length > 0 ? (
    <BuyTogetherContext.Provider value={memoizedProps}>
      <div className={styles.section} id={"buy-together"}>
        <h2 className={styles.title}>Compre Junto</h2>
        <div className={styles.container}>
          <div className={styles.mainImage}>
            <Image
              src={mainImage ?? ""}
              alt={product.image[0].alternateName ?? ""}
              width={650}
              height={650}
            />
            <p data-price>{formatPrice(pricesSummary)}</p>
            <button data-buy-button onClick={handleClick}>
              COMPRAR {products.length + 1} PRODUTOS
            </button>
          </div>
          <ul data-buy-together-items>
            <ItemTogether
              onChangeSize={setSimilarSelectedProduct}
              originalProduct={product}
            />
            {products?.map((currentProduct) => (
              <ItemTogether
                key={currentProduct.isVariantOf.name}
                originalProduct={currentProduct}
                onChangeSize={setSimilarSelectedProduct}
              />
            ))}
          </ul>
        </div>
        {toastProducts.length > 0 ? <ToastAddCart /> : null}
      </div>
    </BuyTogetherContext.Provider>
  ) : (
    <></>
  );
}

export function useBuyTogether() {
  return useContext(BuyTogetherContext);
}

const query = gql(`
  query GetBuyTogetherItems($itemId: String!) {
      product(locator: [{ key: "id", value: $itemId }]) {
        offers {
          offers {
            buyTogetherItems {
              slug
              id: productID
              sku
              name
              gtin
              description

              isVariantOf {
                name
                productGroupID
                skuVariants {
                  activeVariations
                  slugsMap
                  availableVariations
                }
                specificationGroups {
                  name
                  specifications {
                    name
                    values
                  }
                }
              }

              image {
                url
                alternateName
              }

              brand {
                brandName: name
                name
              }

              offers {
                lowPrice
                offers {
                  availability
                  price
                  listPrice
                  quantity
                  seller {
                    identifier
                  }
                }
              }

              additionalProperty {
                propertyID
                name
                value
                valueReference
              }

              # Contains necessary info to add this item to cart
              ...CartProductItem
            }
          }
        }
      }
  }
`);

export default memo(BuyTogether);
