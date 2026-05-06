export interface BuyTogetherProps {
  defaultConfigs: Omit<BuyTogetherConfig, "id">[];
  specificConfigs: BuyTogetherConfig[];
}

interface BuyTogetherConfig {
  id: string;
  term: string;
  quantity: number;
}

export interface ToastProduct {
  name: string;
  image: { url: string; alternateName: string }[];
}

export interface BuyTogetherContextProps {
  bannerCompleteSeuSonho: string | undefined;
  toastProducts: ToastProduct[];
  setToastProducts: React.Dispatch<React.SetStateAction<ToastProduct[]>>;
  setMainImage: React.Dispatch<React.SetStateAction<string | undefined>>;
  similarQuantity: Record<string, number> | null;
  setSimilarQuantity: React.Dispatch<
    React.SetStateAction<Record<string, number> | null>
  >;
}

export interface ItemTogetherProps {
  onChangeSize: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  originalProduct: any;
}

export interface PropsItemTogetherLayout {
  setIsOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  currentProduct: any;
  setMainImage: React.Dispatch<React.SetStateAction<string | undefined>>;
  mainProductImage: string | undefined;
  optionsSize: string[];
  preselectedSize: string;
  optionsColor: string[];
  preselectedColor: string;
  setQuantity: (newQuantity: number) => void;
  quantity: { [key: string]: number };
  setToastProducts: React.Dispatch<React.SetStateAction<ToastProduct[]>>;
  handleChangeSize: (option: string) => void;
}
