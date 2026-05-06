import { useRef } from "react";
import Link from "next/link";
import { ImageCarouselItemProps, InnerImageCarouselProps } from "./types";
import style from "./ImageCarouselUI.module.scss";

const ImageCarouselUIItem = ({
  image,
  aspectRatio,
  firstItem,
}: ImageCarouselItemProps) => {
  return (
    <div
      key={image.src}
      // style={{ aspectRatio: aspectRatio }}
      className={style.carouselImageEachProduct}
    >
      <InsideBlock image={image} firstItem={firstItem} />
    </div>
  );
};

const InsideBlock = ({
  image,
  firstItem,
}: {
  image: InnerImageCarouselProps;
  firstItem: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  if (image.url) {
    return (
      <Link href={image.url} data-carousel-image-item-product-link>
        <div ref={ref} style={{ width: "100%" }}>
          <img
            alt={image.alt}
            src={image.src}
            style={{ width: "100%" }}
            data-carousel-image-banner
          />
        </div>
      </Link>
    );
  }

  return (
    <div ref={ref} style={{ width: "100%" }}>
      <img
        alt={image.alt}
        src={image.src}
        style={{ width: "100%" }}
        data-carousel-image-banner
      />
    </div>
  );
};

export default ImageCarouselUIItem;
