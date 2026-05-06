import Link from "next/link";
import Carousel from "../../ui/Carousel";
import { textCarouselMocks } from "./textCarouselMocks";
import { TextCarouselProps } from "./types";

const TextCarousel = ({
  arrows = true,
  autoPlay = 4000,
  stopAutoplayOnClick = true,
  contents = textCarouselMocks,
  showInDesktop = true,
  showInMobile = true,
  dots = false,
  classCustom = "text-carousel",
  options = {
    itemsPerPage: 1,
    loop: true,
  },
}: TextCarouselProps) => {
  return (
    <>
      {showInDesktop && (
        <div className="desktop">
          <Carousel
            arrows={arrows}
            autoPlay={autoPlay}
            stopAutoplayOnClick={stopAutoplayOnClick}
            dots={dots}
            classCustom={classCustom}
            options={options}
          >
            {contents.map((content) => {
              if (!content.url || content.url.length === 0) {
                return <p key={content.text}>{content.text}</p>;
              }

              return (
                <Link href={content.url} key={content.text}>
                  <p>{content.text}</p>
                </Link>
              );
            })}
          </Carousel>
        </div>
      )}
      {showInMobile && (
        <div className="mobile">
          <Carousel
            arrows={arrows}
            autoPlay={autoPlay}
            stopAutoplayOnClick={stopAutoplayOnClick}
            dots={dots}
            classCustom={classCustom}
            options={options}
          >
            {contents.map((content) => {
              if (!content.url || content.url.length === 0) {
                return <p key={content.text}>{content.text}</p>;
              }
              return (
                <Link href={content.url} key={content.text}>
                  <p>{content.text}</p>
                </Link>
              );
            })}
          </Carousel>
        </div>
      )}
    </>
  );
};

TextCarousel.displayName = "TextCarousel";
export default TextCarousel;
