import Carousel from "../Carousel";
import { ImageCarouselProps } from "./types";
import ImageCarouselItem from "./ImageCarouselUIItem";

const ImageCarouselUI = ({
  arrows,
  autoPlay,
  stopAutoplayOnClick,
  images,
  dots,
  classCustom,
  options,
}: ImageCarouselProps) => {
  return (
    <Carousel 
      arrows={arrows}
      autoPlay={autoPlay}
      stopAutoplayOnClick={stopAutoplayOnClick}
      dots={dots}
      classCustom={classCustom}
      options={options}
    >
      {images.map((image, index) => (
        <>
          <ImageCarouselItem
            image={image}
            aspectRatio={options.aspectRatio}
            firstItem={index === 0}
            />
          {image?.subtitle ? <p data-subtitle>{image?.subtitle}</p> : null}
        </>
      ))}
    </Carousel>
  );
};

ImageCarouselUI.displayName = "ImageCarouselUI";
export default ImageCarouselUI;
