import { useCallback, useEffect, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import type { EmblaCarouselType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import { UseCarouselProps } from "./types";

const useCarousel = ({
  options,
  autoPlay,
  stopAutoplayOnClick,
}: UseCarouselProps) => {

  const [stopPlay, setStopPlay] = useState(!stopAutoplayOnClick);

  const enableAutoplay = !stopPlay && autoPlay > 0;

  const [emblaRef, emblaApi] = useEmblaCarousel(options, enableAutoplay ? [
    Autoplay({ playOnInit: autoPlay > 0, delay: autoPlay }),
  ] : []);

  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [actualSlide, setActualSlide] = useState(0);

  const scrollPrev = useCallback(() => {
    if (!emblaApi) return;

    if(!stopPlay) setStopPlay(true);

    emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (!emblaApi) return;

    if(!stopPlay) setStopPlay(true);

    emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      
      emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onInit = useCallback((emblaApiOnInit: EmblaCarouselType) => {
    setScrollSnaps(emblaApiOnInit.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApiOnSelect: EmblaCarouselType) => {
    setActualSlide(emblaApiOnSelect.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    if (scrollSnaps.length === 0) {
      onInit(emblaApi);
      emblaApi.on("reInit", onInit);
    }
      
    onSelect(emblaApi);
    emblaApi.on("select", onSelect);

  }, [emblaApi, onSelect]);

  return {
    emblaRef,
    scrollPrev,
    scrollNext,
    scrollTo,
    actualSlide,
    scrollSnaps,
  };
};

export default useCarousel;
