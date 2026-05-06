import { Children } from "react";

import { Dots } from "./components/Dots";
import { PrevButton } from "./components/PrevButton";
import { NextButton } from "./components/NextButton";
import style from "./Carousel.module.scss";
import useCarousel from "./useCarousel";
import { CarouselType } from "./types";

export function Carousel({
  arrows = true,
  autoPlay = 1000,
  stopAutoplayOnClick = true,
  children,
  dots = true,
  dotType = "dash",
  options = {
    gap: 0,
  },
  classCustom,
}: Readonly<CarouselType>) {
  const {
    emblaRef,
    scrollPrev,
    scrollNext,
    scrollTo,
    actualSlide,
    scrollSnaps,
  } = useCarousel({ options, autoPlay, stopAutoplayOnClick });

  const itemsPerSlide = options?.itemsPerPage
    ? `${100 / options.itemsPerPage}%`
    : "100%";

  const arrowOnBottom = classCustom === "shelf";

  return (
    <div className={`${style.embla} ${classCustom && style[classCustom]}`}>
      <div data-carousel-viewport ref={emblaRef}>
        <div
          data-carousel-container
          style={{ marginLeft: `-${options.gap}px` }}
        >
          {Children.map(children, (child, index) => (
            <div
              key={index}
              data-carousel-each-slide
              style={{
                flexBasis: itemsPerSlide,
                paddingLeft: options.gap,
              }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {arrows && !arrowOnBottom && (
        <div data-embla-buttons data-carousel-buttons={classCustom}>
          <PrevButton
            onClick={scrollPrev}
            disabled={options && !options.loop && actualSlide === 0}
          />
          <NextButton
            onClick={scrollNext}
            disabled={
              options &&
              !options.loop &&
              actualSlide === (children ? children.length - 1 : 0)
            }
          />
        </div>
      )}
      {dots && (
        <div
          data-embla-dots
          data-carousel-dots={classCustom}
          data-embla-dots-type={dotType}
        >
          {arrows && arrowOnBottom && (
            <PrevButton
              onClick={scrollPrev}
              disabled={options && !options.loop && actualSlide === 0}
            />
          )}
          {scrollSnaps.map((_, index) => (
            <Dots
              key={index}
              onClick={() => scrollTo(index)}
              data-embla-dot
              data-carousel-dot-selected={index === actualSlide}
              data-embla-dot-type={dotType}
            />
          ))}
          {arrows && arrowOnBottom && (
            <NextButton
              onClick={scrollNext}
              disabled={
                options &&
                !options.loop &&
                actualSlide === (children ? children.length - 1 : 0)
              }
            />
          )}
        </div>
      )}
    </div>
  );
}

Carousel.displayName = "Carousel";
export default Carousel;
