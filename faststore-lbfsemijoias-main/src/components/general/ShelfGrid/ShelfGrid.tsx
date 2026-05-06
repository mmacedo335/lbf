import { useProductsQuery } from "@faststore/core";
import type { IStoreSelectedFacet } from "@faststore/api";
import type { ShelfProps } from "../Shelf/types";
import type { ProductsProps } from "../../ui/ShelfUI/types";
import { useCountDown } from "../../../hooks/useCountDown";
import ShelfUIGrid from "../../ui/ShelfUI/ShelfUIGrid";
import Link from "next/link";
import useDeviceInfo from "../../../hooks/useDeviceInfo";
import style from "./ShelfGrid.module.scss";

const DEFAULT_OPTIONS: NonNullable<ShelfProps["options"]> = {
  loop: false,
  itemsPerPage: {
    desktop: 5,
    mobile: 2,
  },
  minHeight: 280,
  aspectRatio: {
    desktop: 1000 / 1000,
    mobile: 500 / 500,
  },
  slidesToScroll: "auto",
  gap: {
    desktop: 24,
    mobile: 8,
  },
};

type Props = Omit<
  ShelfProps,
  "arrows" | "autoPlay" | "stopAutoplayOnClick" | "dots"
> & {
  mobileCount?: number;
  desktopCount?: number;
  seelAllButton: ShelfGridButton;
  vipAreaButton: ShelfGridButton;
};

type ShelfGridButton = {
  shouldRender?: boolean;
  buttonText?: string;
  buttonLink?: string;
};

export default function ShelfGrid({
  showInDesktop = true,
  showInMobile = true,
  classCustom = "shelf-grid",
  order = "score_desc",
  options = DEFAULT_OPTIONS,
  collection = "196",
  mobileCount = 12,
  desktopCount = 20,
  seelAllButton = {
    buttonLink: "/lancamentos",
    buttonText: "VER TODOS",
    shouldRender: true,
  },
  vipAreaButton = {
    buttonLink: "/area-vip",
    buttonText: "ACESSAR ÁREA VIP",
    shouldRender: true,
  },
  ...variables
}: Props) {
  const { resultMasterDataCountdowns } = useCountDown();


  const selectedFacets: IStoreSelectedFacet[] = [
    { key: "productClusterIds", value: collection },
  ];

  const maxFirst = Math.max(desktopCount, mobileCount);
  const data = useProductsQuery({
    sort: order,
    first: maxFirst,
    selectedFacets,
    ...variables,
  });

  const allProducts: ProductsProps[] = data?.search?.products?.edges ?? [];

  const renderButtons = vipAreaButton.shouldRender || seelAllButton.shouldRender;

  const commonProps = {
    arrows: false,
    autoPlay: 0,
    stopAutoplayOnClick: false,
    dots: false,
    classCustom,
    collection,
    order,
    resultMasterDataCountdowns,
  };

  const getDeviceOptions = (device: 'desktop' | 'mobile') => ({
    itemsPerPage: options.itemsPerPage[device],
    minHeight: options.minHeight,
    aspectRatio: options.aspectRatio[device],
    gap: options.gap[device],
  });

  return (
    <div className={"productsContainerGrid container"}>


     {/* <div className={isMobileDevice ? 'mobile' : "desktop"}>
          <ShelfUIGrid
            {...commonProps}
            products={allProducts.slice(0, desktopCount)}
            options={getDeviceOptions('desktop')}
          />
        </div> */}
       

      {showInDesktop && (
        <div className="desktop">
          <ShelfUIGrid
            {...commonProps}
            products={allProducts.slice(0, desktopCount)}
            options={getDeviceOptions('desktop')}
          />
        </div>
      )}

      {showInMobile && (
        <div className="mobile">
          <ShelfUIGrid
            {...commonProps}
            products={allProducts.slice(0, mobileCount)}
            options={getDeviceOptions('mobile')}
          />
        </div>
      )}
      {renderButtons && (
          <div className={style.productGridButtons}>
            <div className={style.productGridButtonsContainer}>
              {seelAllButton.shouldRender && (
                <Link
                  href={seelAllButton.buttonLink ?? "/lancamentos"}
                  className={style.buttonAllProducts}
                >
                  {seelAllButton.buttonText ?? ""}
                </Link>
              )}
              {vipAreaButton.shouldRender && (
                <Link
                  href={vipAreaButton.buttonLink ?? "/area-vip"}
                  className={style.buttonAreaVip}
                >
                  {vipAreaButton.buttonText ?? ""}
                </Link>
              )}
            </div>
          </div>
        )}
    </div>
  );
}

ShelfGrid.displayName = "ShelfGrid";
