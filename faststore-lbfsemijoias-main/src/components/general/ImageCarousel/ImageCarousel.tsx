import { imagesMobileMocks, imagesDesktopMocks } from "./imagesCarouselMocks";
import { ImageCarouselProps } from "./types";
import ImageCarouselUI from "../../ui/ImageCarouselUI";

const ImageCarousel = ({
  arrows = false,
  autoPlay = 0,
  stopAutoplayOnClick = true,
  imagesDesktop = imagesDesktopMocks,
  imagesMobile = imagesMobileMocks,
  showInDesktop = true,
  showInMobile = true,
  dots = true,
  classCustom = "image-carousel",
  options = {
    loop: true,
    itemsPerPage: 1,
    minHeight: 200, 
    aspectRatio: {
      desktop: 1,
      mobile: 1,
    },
  },
}: ImageCarouselProps) => {
  return (
    <section className="bannerIContainer bannerIContainerFull">
      {showInDesktop && (
        <div className="desktop">
          <ImageCarouselUI
            arrows={arrows}
            autoPlay={autoPlay}
            classCustom={classCustom}
            dots={dots}
            images={imagesDesktop}
            options={{
              ...options,
              aspectRatio: options.aspectRatio.desktop,
            }}
            stopAutoplayOnClick={stopAutoplayOnClick}
          />
        </div>
      )}

      {showInMobile && (
        <div className="mobile">
          <ImageCarouselUI
            arrows={arrows}
            autoPlay={autoPlay}
            classCustom={classCustom}
            dots={dots}
            images={imagesMobile}
            options={{
              ...options,
              aspectRatio: options.aspectRatio.mobile,
            }}
            stopAutoplayOnClick={stopAutoplayOnClick}
          />
        </div>
      )}
    </section>
  );
};

ImageCarousel.displayName = "ImageCarousel";
export default ImageCarousel;