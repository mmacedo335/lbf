import { useEffect, useRef } from "react";
import Link from "next/link";
import { BannerUIProps } from "./types";
import style from "./BannerUI.module.scss";

const BannerUI = ({ bannerInfo }: { bannerInfo: BannerUIProps }) => {
  const {
    src = "/",
    alt = "Banner Promotion",
    url = "/",
    width = 1,
    height = 1,
    zoomOnHover = false,
    text = "",
  } = bannerInfo;

  const ref = useRef<HTMLDivElement>(null);

  return (
    <Link href={url}>
      <div
        ref={ref}
        style={{ position: "relative" }}
        className={`${style.banner} ${zoomOnHover && style.zoomOnHover}`}
      >
        <img
          src={src}
          alt={alt}
          style={{
            width: "100%",
            height: "auto",
          }}
          data-fs-banner-img
        />
        {text && <p data-fs-banner-text>{text}</p>}
      </div>
    </Link>
  );
};

export default BannerUI;
