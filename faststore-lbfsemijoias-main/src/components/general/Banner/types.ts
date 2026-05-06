export interface BannerProps {
  src: string;
  alt: string;
  url: string;
  width: number;
  height: number;
  zoomOnHover?: boolean;
  text?: string;
}

export interface BannerDevicesProps {
  desktop: BannerProps;
  mobile: BannerProps;
}
