import { EmblaOptionsType } from "embla-carousel";

export interface ImageCarouselProps {
  container?: boolean;
  arrows?: boolean;
  autoPlay?: number;
  stopAutoplayOnClick?: boolean;
  imagesMobile?: InnerImageCarouselProps[];
  imagesDesktop?: InnerImageCarouselProps[];
  showInDesktop?: boolean;
  showInMobile?: boolean;
  dots?: boolean;
  classCustom?: string;
  options?: EmblaOptionsType & {
    itemsPerPage: number;
    minHeight: number;
    aspectRatio: {
      desktop: number;
      mobile: number;
    };
  };
}

export interface InnerImageCarouselProps {
  url?: string;
  alt: string;
  src: string;
}

export interface ImageCarouselItemProps {
  image: InnerImageCarouselProps;
  aspectRatio: number;
}
