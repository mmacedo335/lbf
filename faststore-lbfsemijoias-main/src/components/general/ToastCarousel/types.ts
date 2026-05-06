import { EmblaOptionsType } from "embla-carousel";
import { ToastProduct } from "../../pdp/CustomProductDetails/components/BuyTogether/types";

export interface ToastCarouselProps {
    arrows?: boolean;
    autoPlay?: number;
    stopAutoplayOnClick?: boolean;
    products?: ToastProduct[];
    showInDesktop?: boolean;
    showInMobile?: boolean;
    dots?: boolean;
    classCustom?: string;
    options?: EmblaOptionsType & {
      itemsPerPage: number;
    };
  }