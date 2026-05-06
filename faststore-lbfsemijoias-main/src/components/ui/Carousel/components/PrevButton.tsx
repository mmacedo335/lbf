import type { CarouselComponentsType } from "../types";
import LeftArrow from "../assets/ArrowLeft.svg";
import Image from "next/image";

export function PrevButton(props: CarouselComponentsType) {
  const { children, ...restProps } = props;

  return (
    <button
      aria-label="Prev Button Carousel"
      data-embla-button
      data-embla-button-prev
      type="button"
      {...restProps}
    >
      <Image {...LeftArrow} alt="Left Arrow" />
      {children}
    </button>
  );
}
