import { ImageGalleryViewer } from "@faststore/ui";
import ImageNext from "next/image";
import { useRouter } from "next/router";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { usePDP } from "src/sdk/overrides/PageProvider";
import { FlagContainerProps } from "../../../ui/Flag/types";
import FlagPdpContainer from "../../../ui/Flag/FlagPdpContainer";
import UIImageGallery from "./UIImageGallery";
import type { ImageElementData } from "../components/UIImageGallery";
import { useProductsQuery } from "@faststore/core";
import DownloadImagesButton from "./DownloadImagesButton/DownloadImagesButton";
import PdpCartToast from "./PdpCartToast/PdpCartToast";
import { useCart } from "src/sdk/cart";

interface GalleryDataProps extends ImageElementData {
  video?: string;
}

export interface ImageGalleryProps {
  images?: unknown;
  showWishlistToast?: (value: boolean) => void;
}

const BATH_CANDS = ["BANHO", "Banho"];

const findVarProp = (available: Record<string, any>) => {
  const keys = Object.keys(available ?? {});
  if (!keys.length) return "";
  const bath = keys.find((k) =>
    BATH_CANDS.some((c) => c.toLowerCase() === k.toLowerCase())
  );
  return bath ?? keys[0];
};

const resolveSlugFromSlugsMap = (
  slugsMap: Record<string, string> = {},
  propName: string,
  value: string
) => {
  if (!propName || !value) return undefined;
  const directKey = `${propName}-${value}`;
  if (slugsMap[directKey]) return slugsMap[directKey];
  const target = `${propName}-${value}`.toLowerCase();
  for (const [k, v] of Object.entries(slugsMap)) {
    if (k.toLowerCase() === target) return v;
  }
  for (const [k, v] of Object.entries(slugsMap)) {
    const lk = k.toLowerCase();
    if (lk.includes(propName.toLowerCase()) && lk.includes(value.toLowerCase()))
      return v;
  }
  return undefined;
};

type Opt = { value: string; label?: string; src?: string; alt?: string };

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

const useImageSize = () => {
  const [imageSize, setImageSize] = useState(570);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateImageSize = () => {
      const width = window.innerWidth;
      if (width >= 1024 && width < 1400) {
        setImageSize(500);
      } else if (width >= 1400) {
        setImageSize(570);
      }
    };

    updateImageSize();
    window.addEventListener("resize", updateImageSize);
    return () => window.removeEventListener("resize", updateImageSize);
  }, []);

  return imageSize;
};

const stripSlug = (s?: string) =>
  (s ?? "").replace(/^\//, "").replace(/\/p$/, "");

const getNodeSlug = (n?: {
  slug?: string;
  productLink?: string | null;
  path?: string | null;
}) => stripSlug(n?.slug ?? n?.productLink ?? n?.path ?? "");

const ImageGallery = ({
  showWishlistToast,
  images: _ignored,
  ...otherProps
}: ImageGalleryProps) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const isMobile = useIsMobile();
  const imageSize = useImageSize();
  const { asPath } = useRouter();
  const context = usePDP();
  const product = context?.data?.product;
  const flagProps = product as unknown as FlagContainerProps["product"];
  const { items } = useCart();

  const skuVars = product?.isVariantOf?.skuVariants;
  const available = skuVars?.availableVariations ?? {};
  const slugsMap = skuVars?.slugsMap ?? {};
  const varPropName = findVarProp(available);

  const varOptions: Opt[] = useMemo(
    () =>
      (available[varPropName] ?? []).map((o: any) =>
        typeof o === "string"
          ? { value: o }
          : { value: o.value, label: o.label, src: o.src, alt: o.alt }
      ),
    [available, varPropName]
  );

  const currentVal =
    product?.additionalProperty?.find((p: any) => p.name === varPropName)
      ?.value ??
    skuVars?.activeVariations?.[varPropName] ??
    "";

  const optionsOrdered = useMemo(() => {
    if (!currentVal) return varOptions;
    const arr = [...varOptions];
    arr.sort((a, b) =>
      a.value === currentVal ? -1 : b.value === currentVal ? 1 : 0
    );
    return arr;
  }, [varOptions, currentVal]);

  const groupId = product?.isVariantOf?.productGroupID ?? "";
  const siblingsEdges = groupId
    ? useProductsQuery({
        selectedFacets: [{ key: "similars", value: groupId }],
        first: 50,
        after: "0",
      })?.search.products.edges
    : undefined;

  const siblingsKey = useMemo(
    () => (siblingsEdges ?? []).map((e) => e.node.id).join("|"),
    [siblingsEdges]
  );

  const getProductQuantity = () => {
    if (!product?.sku) return 0;
    const cartItem = items.find((item) => item.itemOffered.sku === product.sku);
    return cartItem ? cartItem.quantity : 0;
  };

  const productQuantity = getProductQuantity();

  const shouldShowToast = productQuantity > 0;

  const gallery: GalleryDataProps[] = useMemo(() => {
    if (!product) return [];

    const seen = new Set<string>();
    const list: GalleryDataProps[] = [];
    const pushImg = (url?: string, alt?: string) => {
      if (!url || seen.has(url)) return;
      seen.add(url);
      list.push({
        url,
        alternateName: alt ?? product?.isVariantOf?.name ?? "",
      });
    };

    (product.image ?? []).forEach((img: any) =>
      pushImg(img?.url, img?.alternateName)
    );
    (product.image ?? []).forEach((img: any) =>
      pushImg(img?.url, img?.alternateName)
    );

    const currSlug = getNodeSlug(product);

    const siblingsBySlug = new Map(
      (siblingsEdges ?? []).map((e) => [getNodeSlug(e.node), e.node])
    );

    // const currSlug = stripSlug(product?.slug);
    // const siblingsBySlug = new Map(
    //   (siblingsEdges ?? []).map((e) => [stripSlug(e.node.slug), e.node])
    // );

    optionsOrdered.forEach((opt) => {
      const slug = resolveSlugFromSlugsMap(slugsMap, varPropName, opt.value);
      const clean = stripSlug(slug);
      if (!clean || clean === currSlug) return;

      const node = siblingsBySlug.get(clean);
      if (node) {
        (node.image ?? []).forEach((img: any) =>
          pushImg(img?.url, img?.alternateName ?? node?.isVariantOf?.name)
        );
      } else if (opt.src) {
        pushImg(opt.src, opt.alt ?? product?.isVariantOf?.name);
      }
    });

    return list;
  }, [product, optionsOrdered, slugsMap, varPropName, siblingsKey]);

  useEffect(() => setSelectedImageIdx(0), [asPath]);

  const viewerRef = useRef<HTMLDivElement | null>(null);
  const slideHRef = useRef<number>(imageSize);
  const rafRef = useRef<number | null>(null);

  const measure = () => {
    const node = viewerRef.current;
    if (!node) return;
    const first = node.firstElementChild as HTMLElement | null;
    if (first) {
      const h = first.offsetHeight;
      if (h > 0) slideHRef.current = h;
    }
  };

  useEffect(() => {
    if (isMobile) return;
    slideHRef.current = imageSize;
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [gallery.length, isMobile, imageSize]);

  const scrollToIndex = (idx: number) => {
    if (isMobile) return;
    const node = viewerRef.current;
    if (!node) return;
    node.scrollTo({ top: idx * slideHRef.current, behavior: "smooth" });
  };

  const onThumbClick = (idx: number) => {
    setSelectedImageIdx(idx);
    scrollToIndex(idx);
  };

  const onViewerScroll = () => {
    if (isMobile) return;
    const node = viewerRef.current;
    if (!node) return;
    if (rafRef.current != null) return;
    rafRef.current = requestAnimationFrame(() => {
      const idx = Math.round(node.scrollTop / slideHRef.current);
      if (idx !== selectedImageIdx) setSelectedImageIdx(idx);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    });
  };

  const active = gallery[selectedImageIdx];

  return (
    <UIImageGallery
      images={gallery}
      selectedImageIdx={selectedImageIdx}
      setSelectedImageIdx={onThumbClick}
      imageSize={imageSize}
      {...otherProps}
    >
      <ImageGalleryViewer>
        {flagProps && (
          <FlagPdpContainer product={flagProps} type="productImage" />
        )}

        <DownloadImagesButton
          images={gallery}
          productName={product?.isVariantOf?.name || ""}
          productSku={product?.sku}
        />

        {shouldShowToast && (
          <PdpCartToast
            quantity={productQuantity}
            isVisible={true}
            onHide={() => {}}
          />
        )}

        {!isMobile ? (
          <div
            ref={viewerRef}
            onScroll={onViewerScroll}
            data-pdp-overflow-scroll-img
            style={{
              borderRadius: 8,
            }}
          >
            {gallery.map((item, idx) => (
              <div
                key={`${item.url}-${idx}`}
                style={{
                  scrollSnapAlign: "start",
                  height: imageSize,
                  width: imageSize,
                  position: "relative",
                  paddingRight: 20,
                }}
              >
                <Image
                  src={item.url}
                  alt={item.alternateName ?? ""}
                  width={imageSize}
                  height={imageSize}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    borderRadius: 16,
                  }}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ) : (
          <div
            data-pdp-image-mobile
            style={{
              width: "100%",
              borderRadius: 8,
            }}
          >
            {active ? (
              <img
                src={active.url}
                alt={active.alternateName ?? ""}
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: 16,
                }}
              />
            ) : null}
          </div>
        )}

        {!isMobile && (
          <>
            <button
              onClick={() => onThumbClick(Math.max(selectedImageIdx - 1, 0))}
              data-fs-arrow
              data-fs-arrow-left
            >
              <ImageNext height={18} width={10} src="" alt="left arrow" />
            </button>
            <button
              onClick={() =>
                onThumbClick(
                  Math.min(
                    selectedImageIdx + 1,
                    Math.max(gallery.length - 1, 0)
                  )
                )
              }
              data-fs-arrow
              data-fs-arrow-right
            >
              <ImageNext height={18} width={10} src="" alt="right arrow" />
            </button>
          </>
        )}
      </ImageGalleryViewer>
    </UIImageGallery>
  );
};

export default ImageGallery;
