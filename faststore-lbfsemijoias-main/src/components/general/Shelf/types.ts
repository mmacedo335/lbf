import { EmblaOptionsType } from "embla-carousel";
import { ProductsQueryVariablesProps } from "../../ui/ShelfUI/ProductsQueryVariablesProps";
import { Sort } from "../../ui/ShelfUI/types";
import { MasterDataProps } from "../CountDownCollection/CountDownCollection";

export interface ShelfProps extends Partial<ProductsQueryVariablesProps> {
  arrows?: "visible" | "hidden" | "mobileOnly" | "desktopOnly";
  autoPlay?: number;
  stopAutoplayOnClick?: boolean;
  showInDesktop?: boolean;
  showInMobile?: boolean;
  dots?: "visible" | "hidden" | "mobileOnly" | "desktopOnly";
  classCustom?: string;
  collection?: string;
  order?: Sort;
  options?: EmblaOptionsType & {
    itemsPerPage: {
      desktop: number;
      mobile: number;
    };
    minHeight: number;
    aspectRatio: {
      desktop: number;
      mobile: number;
    };
    gap: {
      desktop: number;
      mobile: number;
    };
  };
  countdownTextShelf?: {
    textOne?: string;
    textTwo?: string;
  };
}
