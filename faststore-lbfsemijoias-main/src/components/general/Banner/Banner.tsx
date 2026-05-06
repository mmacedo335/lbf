import { desktopBannerMock, mobileBannerMock } from "./bannerMock";
import { BannerDevicesProps } from "./types";
import BannerUI from "../../ui/BannerUI";

const Banner = ({ desktop, mobile }: BannerDevicesProps) => {
  const desktopData = desktop?.src ? desktop : desktopBannerMock;
  const mobileData = mobile?.src ? mobile : mobileBannerMock;

  return (
    <section className="bannerIContainer">
      <div className="desktop">
        <BannerUI bannerInfo={desktopData} />
      </div>

      <div className="mobile">
        <BannerUI bannerInfo={mobileData} />
      </div>
    </section>
  );
};

export default Banner;
