import Banner from "./general/Banner";
import ImageCarousel from "./general/ImageCarousel";
import Newsletter from "./general/Newsletter";
import RichText from "./general/RichText";
import Shelf from "./general/Shelf";
import Spacer from "./general/Spacer";
import TextCarousel from "./general/TextCarousel";
import CustomProductDetails from "./pdp/CustomProductDetails";
import Header from "./general/Header";
import Footer from "./general/Footer";
import ProductDescription from "./pdp/ProductDescription";
import CustomProductGallery from "./ProductGalleryCustom";
import BusinessCtas from "./general/BusinessCtas";
import HeroTiles from "./general/HeroTiles";
import PartnershipCall from "./general/PartnershipCall";
import ShelfGrid from "./general/ShelfGrid/ShelfGrid";
import PopupModal from "./general/PopupModal";
import ProductDetailed from "./categorie-page/ProductDetailed";
import { ComponentType } from "react";
import TextSeoSearch from "./general/TextSeoSearch";
import FaqItens from "./general/FaqItens";
import VipBreadcrumb from "./general/VipBreadcrumb";
import VipCollectionsShowcase from "./general/VipCollectionsShowcase";
import VipCollectionDetail from "./general/VipCollectionDetail";
import VipTabsAndLanding from "./general/VipTabsAndLanding";
import TextSeoSimple from "./general/TextSeoSimple";
import BreadcrumbPage from "./general/BreadcrumbPage";
import TextPartner from "./general/TextPartner";
import PartnershipCallContact from "./general/PartnershipCallContact";
import StoreItem from "./general/StoreItem";
import MetaTagCleanup from "./SEO/PageNoindexNofollow";
import DynamicCanonical from "./SEO/DynamicCanonical";

const Noop: ComponentType<any> = () => null;

export default {
  Spacer,
  Banner,
  ImageCarousel,
  Shelf,
  ShelfGrid,
  TextCarousel,
  RichText,
  Newsletter,
  Header,
  Footer,
  ProductDescription,
  CustomProductDetails,
  CustomProductGallery,
  BusinessCtas,
  HeroTiles,
  PartnershipCall,
  Carousel: Noop,
  InfoLoja: Noop,
  TopBar: Noop,
  PopupModal,
  ProductDetailed,
  TextSeoSearch,
  FaqItens,
  VipBreadcrumb,
  VipCollectionsShowcase,
  VipCollectionDetail,
  VipTabsAndLanding,
  TextSeoSimple,
  BreadcrumbPage,
  TextPartner,
  PartnershipCallContact,
  StoreItem,
  MetaTagCleanup,
  DynamicCanonical,
};
