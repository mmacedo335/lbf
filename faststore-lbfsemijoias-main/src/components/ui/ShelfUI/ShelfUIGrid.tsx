import { ShelfPropsUI } from "./types";
import ShelfSkeleton from "./Skeleton";
import ShelfItem from "../../general/Shelf/ShelfItem";
import styles from "./ShelfUIGrid.module.scss";
import { useEffect, useState } from "react";
import { mockProducts } from "../ProductGallery/ProductGallery";

const MockProductsShelfGrid = () => {
  return (
    <div className={styles.containerGridAllProducts + " shelf-grid"}>
      <div className={styles.containerGridAllProductsContent}>
        {mockProducts.map((product, idx) => (
          <div key={idx}>
            <div
              data-shelf--container="true"
              className="data-shelf--container--nothover"
            >
              <div
                data-shelf-img-container="true"
                style={{ aspectRatio: "1 / 1", position: "relative" }}
              >
                <a
                  data-shelf-product-all-links="true"
                  href={`/${product.slug}/p`}
                >
                  <div data-shelf-img-click-area="true">
                    <div
                      data-fs-flag-absolute="true"
                      className="Flag_flagContainerAbsolute__prG4l"
                    >
                      <div data-fs-flag-container="true"></div>
                    </div>
                    <img
                      alt=""
                      data-shelf-img-nothover="true"
                      loading="eager"
                      decoding="async"
                      width="300"
                      height="300"
                      src={product.image}
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        inset: "0px",
                        color: "transparent",
                      }}
                    />
                    <img
                      alt=""
                      data-shelf-img-hover="true"
                      loading="eager"
                      decoding="async"
                      width="300"
                      height="300"
                      src={product.image}
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        inset: "0px",
                        color: "transparent",
                      }}
                    />
                  </div>
                </a>
              </div>
              <div data-shelf-infos="true">
                <p data-shelf-title="true">
                  <a href={`/${product.slug}/p`}>{product.name}</a>
                </p>
                <p data-shelf-subtitle="true">
                  <a href={`/${product.slug}/p`}>{product.ref}</a>
                </p>
              </div>
              <a href="/api/io/login" data-shelf-login-button="true">
                FAÇA LOGIN
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ShelfUIGrid = ({
  products,
  arrows,
  autoPlay,
  stopAutoplayOnClick,
  dots,
  classCustom,
  options,
  countdownTextShelf,
  resultMasterDataCountdowns,
}: ShelfPropsUI) => {
  const [isJSEnabled, setIsJSEnabled] = useState(false);

  useEffect(() => {
    setIsJSEnabled(true);
  }, []);

  if (products?.length === 0) {
    return (
      <div
        style={{
          flexDirection: "column",
          gap: "20px",
          display: "flex",
        }}
      >
        {Array(4)
          .fill(0)
          .map((item, index) => (
            <ShelfSkeleton
              key={`skeleton-grid-${index}`}
              arrows={arrows}
              autoPlay={autoPlay}
              stopAutoplayOnClick={stopAutoplayOnClick}
              dots={dots}
              dotType="circle"
              classCustom={classCustom}
              options={options}
            />
          ))}
      </div>
    );
  }

  return (
    <>
      {!isJSEnabled && (
        <div id="seo-shelf-fallback">
          <MockProductsShelfGrid />
        </div>
      )}

      {isJSEnabled && (
        <div id="dynamic-shelf-grid">
          <div
            className={`${styles.containerGridAllProducts} ${(
              classCustom ?? ""
            ).trim()}`}
          >
            <div className={styles.containerGridAllProductsContent}>
              {products?.map((product) => (
                <ShelfItem
                  key={
                    product.node.id || product.node.slug || product.node.name
                  }
                  aspectRatio={options.aspectRatio}
                  resultMasterDataCountdowns={resultMasterDataCountdowns}
                  countdownTextShelf={countdownTextShelf}
                  {...product.node}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <noscript>
        <style>
          {`
            #seo-shelf-fallback { display: block !important; }
            #dynamic-shelf-grid { display: none !important; }
          `}
        </style>
      </noscript>
    </>
  );
};

ShelfUIGrid.displayName = "ShelfUIGrid";
export default ShelfUIGrid;
