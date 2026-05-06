import ShelfUI from "../../ui/ShelfUI";
import { ShelfProps } from "./types";
import { useProductsQuery } from "@faststore/core";
import type { IStoreSelectedFacet } from "@faststore/api";
import { ProductsProps } from "../../ui/ShelfUI/types";
import { useCountDown } from "../../../hooks/useCountDown";
import { useEffect, useMemo, useRef, useState } from "react";
import style from "./Shelf.module.scss";

type ShelfTab = {
  label: string;
  collection: string;
  descriptionHtml?: string;
};

const Shelf = ({
  arrows = "mobileOnly",
  autoPlay = 0,
  stopAutoplayOnClick = true,
  showInDesktop = true,
  showInMobile = true,
  dots = "visible",
  classCustom = "shelf",
  order = "price_desc",
  options = {
    loop: true,
    itemsPerPage: { desktop: 5, mobile: 2 },
    minHeight: 280,
    aspectRatio: { desktop: 1000 / 1000, mobile: 500 / 500 },
    slidesToScroll: "auto",
    gap: { desktop: 45, mobile: 8 },
  },
  collection = "196",
  countdownTextShelf,
  headerTitle,
  headerDescriptionHtml,
  tabs,

  ...variables
}: ShelfProps & {
  headerTitle?: string;
  headerDescriptionHtml?: string;
  tabs?: ShelfTab[];
}) => {
  const { resultMasterDataCountdowns } = useCountDown();

  const [activeIndex, setActiveIndex] = useState(0);

  const activeCollection = useMemo(() => {
    if (tabs?.length)
      return tabs[Math.max(0, Math.min(activeIndex, tabs.length - 1))]
        .collection;
    return collection;
  }, [tabs, activeIndex, collection]);

  const selectedFacets: IStoreSelectedFacet[] = [
    { key: "productClusterIds", value: activeCollection },
  ];

  const data = useProductsQuery({
    sort: order,
    first: 20,
    selectedFacets,
    ...variables,
  });

  const products: ProductsProps[] = data?.search?.products?.edges ?? [];

  const rightHtml = useMemo(() => {
    const tabDesc = tabs?.[activeIndex]?.descriptionHtml;
    return tabDesc ?? headerDescriptionHtml ?? "";
  }, [tabs, activeIndex, headerDescriptionHtml]);

  const descRef = useRef<HTMLDivElement | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showToggle, setShowToggle] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const updateMQ = () => setIsMobile(mq.matches);
    updateMQ();
    mq.addEventListener?.("change", updateMQ);
    return () => mq.removeEventListener?.("change", updateMQ);
  }, []);

  useEffect(() => {
    const el = descRef.current;
    if (!el) {
      setShowToggle(false);
      return;
    }

    if (isMobile && !isExpanded) {
      el.classList.add(style.clamp2);
    } else {
      el.classList.remove(style.clamp2);
    }

    requestAnimationFrame(() => {
      if (!el) return;
      const hasOverflow = el.scrollHeight > el.clientHeight + 1;
      setShowToggle(isMobile && hasOverflow);
    });
  }, [rightHtml, isMobile, isExpanded]);

  return (
    <div className={`${style.shelfContainer} container`}>
      {(headerTitle || tabs?.length || rightHtml) && (
        <div data-shelf-header>
          {headerTitle && <h2 data-shelf-header-title>{headerTitle}</h2>}

          {(tabs?.length || rightHtml) && (
            <div data-shelf-header-row>
              {tabs?.length ? (
                <ul data-shelf-tabs>
                  {tabs.map((t, i) => (
                    <li key={`${t.label}-${t.collection}`}>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(i)}
                        data-active={i === activeIndex}
                        aria-pressed={i === activeIndex}
                        style={{
                          backgroundColor:
                            i === activeIndex ? "#615756" : "white",
                          color: i === activeIndex ? "white" : "#615756",
                        }}
                      >
                        {t.label}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <span />
              )}

              {rightHtml ? (
                <div data-shelf-header-desc>
                  <div
                    ref={descRef}
                    className={!isMobile ? style.desktopDesc : undefined}
                    dangerouslySetInnerHTML={{ __html: rightHtml }}
                  />
                  {isMobile && (
                    <button
                      type="button"
                      className={style.readMoreBtn}
                      onClick={() => setIsExpanded((v) => !v)}
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? "Ler menos" : "Ler mais"}
                    </button>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </div>
      )}

      {showInDesktop && (
        <div className="desktop">
          <ShelfUI
            products={products}
            arrows={arrows === "desktopOnly" || arrows === "visible"}
            autoPlay={autoPlay}
            stopAutoplayOnClick={stopAutoplayOnClick}
            dots={dots === "desktopOnly" || dots === "visible"}
            classCustom={classCustom}
            collection={activeCollection}
            order={order}
            options={{
              ...options,
              aspectRatio: options.aspectRatio.desktop,
              itemsPerPage: options.itemsPerPage.desktop,
              gap: options.gap.desktop,
            }}
            countdownTextShelf={countdownTextShelf}
            resultMasterDataCountdowns={resultMasterDataCountdowns}
          />
        </div>
      )}

      {showInMobile && (
        <div className="mobile">
          <ShelfUI
            products={products}
            arrows={arrows === "mobileOnly" || arrows === "visible"}
            autoPlay={autoPlay}
            stopAutoplayOnClick={stopAutoplayOnClick}
            dots={dots === "mobileOnly" || dots === "visible"}
            classCustom={classCustom}
            collection={activeCollection}
            options={{
              ...options,
              aspectRatio: options.aspectRatio.mobile,
              itemsPerPage: options.itemsPerPage.mobile,
              gap: options.gap.mobile,
            }}
            countdownTextShelf={countdownTextShelf}
            resultMasterDataCountdowns={resultMasterDataCountdowns}
          />
        </div>
      )}
    </div>
  );
};

Shelf.displayName = "Shelf";
export default Shelf;
