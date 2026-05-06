import Carousel from "../../../ui/Carousel";
import { CarouselType } from "../../../ui/Carousel/types";
import styleSkeleton from "./ShelfSkeleton.module.scss";

const ShelfSkeleton = ({
  arrows,
  autoPlay,
  stopAutoplayOnClick,
  dots,
  dotType,
  classCustom,
  options = {
    loop: true,
    itemsPerPage: 5,
    minHeight: 280,
    aspectRatio: 1000 / 1000,
    slidesToScroll: "auto",
  },
}: CarouselType) => {
  return (
    <div className={styleSkeleton.shelfSkeletonContainer}>
      {Array(options?.itemsPerPage ?? 5)
        .fill(0)
        .map((item, index) => (
          <div key={`skeleton-${index}`} data-shelf-skeleton-group>
            <div
              style={{ aspectRatio: options.aspectRatio }}
              data-shelf-img-container
            >
              <div data-shelf-skeleton-background></div>
            </div>
            <div data-shelf-infos>
              <p data-shelf-skus></p>
              <p data-shelf-title></p>
              <p data-shelf-productId></p>
            </div>
          </div>
        ))}
    </div>
  );
};

export default ShelfSkeleton;
