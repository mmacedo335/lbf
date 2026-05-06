import { EmblaOptionsType } from "embla-carousel";
import { BenefitsProps } from "../Header/Benefits";

export interface TextCarouselProps {
  arrows?: boolean;
  autoPlay?: number;
  stopAutoplayOnClick?: boolean;
  contents: BenefitsProps[];
  showInDesktop?: boolean;
  showInMobile?: boolean;
  dots?: boolean;
  classCustom?: string;
  options?: EmblaOptionsType & {
    itemsPerPage: number;
  };
}
