import Image from "next/image";
import Carousel from "../../ui/Carousel";
import { toastCarouselMocks } from "./toastCarouselMocks";
import { ToastCarouselProps } from "./types";

import styles from "./toastCarousel.module.scss";

const ToastCarousel = ({
  arrows = true,
  autoPlay = 3000,
  stopAutoplayOnClick = true,
  products = toastCarouselMocks,
  showInDesktop = true,
  showInMobile = true,
  dots = false,
  classCustom = "toast-carousel",
  options = {
    itemsPerPage: 1,
    loop: true,
  },
}: ToastCarouselProps) => {
  return (
    <>
      {showInDesktop && (
        <div className={"desktop" + " " + styles.container}>
          <Carousel
            arrows={products.length > 2 ? arrows : false}
            autoPlay={autoPlay}
            stopAutoplayOnClick={stopAutoplayOnClick}
            dots={dots}
            classCustom={classCustom}
            options={options}
          >
            {products.map((product) => (
              <div className={styles.containerItem} key={product.name}>
                <Image
                  src={product.image[0].url}
                  alt={product.image[0].alternateName}
                  width={100}
                  height={100}
                />
                <div data-fs-message>
                  <p>{product.name}</p>
                  <p>
                    adicionado no <u>seu carrinho</u>
                  </p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      )}
      {showInMobile && (
        <div className={"mobile" + " " + styles.container}>
          <Carousel
            arrows={products.length > 2 ? arrows : false}
            autoPlay={autoPlay}
            stopAutoplayOnClick={stopAutoplayOnClick}
            dots={dots}
            classCustom={classCustom}
            options={options}
          >
            {products.map((product) => (
              <div key={product.name}>
                <div>
                  <p>{product.name}</p>
                  <p>
                    adicionado no <u>seu carrinho</u>
                  </p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      )}
    </>
  );
};

ToastCarousel.displayName = "Toast Carousel";
export default ToastCarousel;
