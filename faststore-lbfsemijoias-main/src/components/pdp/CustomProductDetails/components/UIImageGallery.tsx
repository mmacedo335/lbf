import React, { forwardRef, useEffect, useState } from "react";
import type { HTMLAttributes } from "react";

export interface ImageElementData {
  url: string;
  alternateName: string;
}

export interface ImageGalleryProps extends HTMLAttributes<HTMLDivElement> {
  testId?: string;
  images: ImageElementData[];
  selectedImageIdx: number;
  setSelectedImageIdx: (idx: number) => void;
  imageSize?: number;
}
const useIsMobile = (bp = 768) => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(`(max-width:${bp}px)`);
    const onChange = (e: MediaQueryListEvent | MediaQueryList) =>
      setIsMobile("matches" in e ? e.matches : (e as MediaQueryList).matches);
    setIsMobile(mql.matches);
    if (mql.addEventListener) mql.addEventListener("change", onChange);
    else mql.addListener(onChange);
    return () => {
      if (mql.removeEventListener) mql.removeEventListener("change", onChange);
      else mql.removeListener(onChange);
    };
  }, [bp]);
  return isMobile;
};

const UIImageGallery = forwardRef<HTMLDivElement, ImageGalleryProps>(
  function UIImageGallery(
    {
      images,
      children,
      selectedImageIdx,
      setSelectedImageIdx,
      testId = "fs-image-gallery",
      imageSize = 570,
      ...otherProps
    },
    ref
  ) {
    const isMobile = useIsMobile();

    const thumbW = isMobile ? 65 : 80;
    const thumbH = isMobile ? 35 : 80;
    const thumbsCol = isMobile ? 65 : 96;
    const viewerW: number | string = isMobile ? "100%" : imageSize;

    return (
      <section
        ref={ref}
        data-fs-image-gallery="with-selector"
        data-testid={testId}
        {...otherProps}
      >
        <div
          data-pdp-gallery
          style={{
            gridTemplateColumns: `${thumbsCol}px 1fr`,
          }}
        >
          <div
            data-pdp-thumbs
            style={{
              width: thumbsCol,
            }}
          >
            {images.map((img, idx) => {
              const active = idx === selectedImageIdx;
              return (
                <button
                  key={`${img.url}-${idx}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedImageIdx(idx)}
                  data-pdp-thumb-btn
                  style={{
                    width: thumbW,
                    height: thumbH,
                    borderRadius: 8,
                    overflow: "hidden",
                    border: active
                      ? "1px solid #615756"
                      : "1px solid transparent",
                    padding: 0,
                    background: "transparent",
                    cursor: "pointer",
                  }}
                >
                  <img
                    src={img.url}
                    alt={img.alternateName ?? ""}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div
            data-pdp-viewer
            style={{
              width: viewerW,
              position: "relative",
            }}
          >
            {children}
          </div>
        </div>
      </section>
    );
  }
);

export type { ImageGalleryProps as UIImageGalleryProps };
export default UIImageGallery;
