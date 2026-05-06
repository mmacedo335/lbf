import { useState, useRef, useEffect } from "react";
import ShelfUI from "../ShelfUI";
import { ShelfPropsUI } from "../ShelfUI/types";

interface LazyShelfProps extends ShelfPropsUI {
  collection?: string;
  rootMargin?: string;
  threshold?: number;
}

const LazyShelf = ({
  products,
  arrows,
  autoPlay,
  stopAutoplayOnClick,
  dots,
  classCustom,
  options,
  countdownTextShelf,
  resultMasterDataCountdowns,
  collection,
  rootMargin = "100px",
  threshold = 0.1,
}: LazyShelfProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasLoaded) {
          setIsVisible(true);
          setHasLoaded(true);
          observer.disconnect();
        }
      },
      {
        rootMargin,
        threshold,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [rootMargin, threshold, hasLoaded]);

  return (
    <div ref={ref} data-lazy-shelf>
      {isVisible ? (
        <ShelfUI
          products={products}
          arrows={arrows}
          autoPlay={autoPlay}
          stopAutoplayOnClick={stopAutoplayOnClick}
          dots={dots}
          classCustom={classCustom}
          options={options}
          countdownTextShelf={countdownTextShelf}
          resultMasterDataCountdowns={resultMasterDataCountdowns}
          collection={collection}
        />
      ) : (
        <div
          style={{
            minHeight: options?.minHeight || 280,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
          }}
        >
          <div style={{ color: "#999", fontSize: "14px" }}>
            Carregando produtos...
          </div>
        </div>
      )}
    </div>
  );
};

export default LazyShelf;
