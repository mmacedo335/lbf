import Carousel from "../Carousel";
import { ShelfPropsUI } from "./types";
import ShelfItem from "../../general/Shelf/ShelfItem";
import ShelfSkeleton from "./Skeleton";
import ShelfUIGrid from "./ShelfUIGrid";

const ShelfUI = ({
  products,
  arrows,
  autoPlay,
  stopAutoplayOnClick,
  dots,
  classCustom,
  options,
  countdownTextShelf,
  resultMasterDataCountdowns,
  collection,
}: ShelfPropsUI & { collection?: string }) => {
  if (!products || products.length === 0) {
    return (
      <ShelfSkeleton
        arrows={arrows}
        autoPlay={autoPlay}
        stopAutoplayOnClick={stopAutoplayOnClick}
        dots={dots}
        dotType="circle"
        classCustom={classCustom}
        options={options}
      />
    );
  }

  const seeAllHref = "/lancamentos";

  return (
    <div data-shelf-ui--content>
      <div className="desktop">
        <Carousel
          arrows={arrows}
          autoPlay={autoPlay}
          stopAutoplayOnClick={stopAutoplayOnClick}
          dots={dots}
          dotType="circle"
          classCustom={classCustom}
          options={options}
        >
          {products.map((product) => (
            <ShelfItem
              key={product.node.id ?? product.node.slug ?? product.node.name}
              aspectRatio={options.aspectRatio}
              resultMasterDataCountdowns={resultMasterDataCountdowns}
              countdownTextShelf={countdownTextShelf}
              {...product.node}
            />
          ))}
        </Carousel>
      </div>

      <div className="mobile">
        <ShelfUIGrid
          products={products.slice(0, 4)}
          arrows={false}
          autoPlay={0}
          stopAutoplayOnClick={false}
          dots={false}
          classCustom={classCustom}
          collection={collection}
          options={{
            itemsPerPage: 2,
            minHeight: (options as any)?.minHeight ?? 280,
            aspectRatio: options.aspectRatio,
            gap: (options as any)?.gap ?? 8,
          }}
          countdownTextShelf={countdownTextShelf}
          resultMasterDataCountdowns={resultMasterDataCountdowns}
        />

        <div className="data-shelf-mobile-see-more">
          <a href={seeAllHref} data-shelf-mobile-see-more>
            VER MAIS
          </a>
        </div>
      </div>
    </div>
  );
};

ShelfUI.displayName = "ShelfUI";
export default ShelfUI;
