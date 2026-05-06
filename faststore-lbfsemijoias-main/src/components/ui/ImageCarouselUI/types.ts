import { EmblaOptionsType } from "embla-carousel";

export interface ImageCarouselProps {
  arrows: boolean;
  autoPlay: number;
  stopAutoplayOnClick: boolean;
  images: InnerImageCarouselProps[];
  dots: boolean;
  classCustom: string;
  options: EmblaOptionsType & {
    itemsPerPage: number;
    minHeight: number;
    aspectRatio: number;
    gap?: number
  };
}

export interface InnerImageCarouselProps {
  url?: string;
  alt: string;
  src: string;
  subtitle?: string;
}

export interface ImageCarouselItemProps {
  image: InnerImageCarouselProps;
  aspectRatio: number;
  firstItem: boolean;
}
