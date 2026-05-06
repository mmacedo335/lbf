import type { CarouselComponentsType } from "../types";
import RightArrow from "../assets/ArrowRight.svg";
import Image from "next/image";

export function NextButton(props: CarouselComponentsType) {
  const { children, ...restProps } = props;

  return (
    <button
      aria-label="Next Button Carousel"
      data-embla-button
      data-embla-button-next
      type="button"
      {...restProps}
    >
      <Image {...RightArrow} alt="Right Arrow" />
      {children}
    </button>
  );
}
