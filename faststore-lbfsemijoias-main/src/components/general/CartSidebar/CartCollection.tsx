import Carousel from "../../ui/Carousel";
import styles from "./CartSlider.module.scss";
import { AddToCartButton } from "../../pdp/CustomProductDetails/components/AddToCartButton";

interface CartSliderProps {
  products?: any[];
}

const CartCollection = ({ products = [] }: CartSliderProps) => {
  return (
    <div className={styles.cart_carousel_container}>
      <Carousel
        arrows={false}
        autoPlay={0}
        dots={true}
        classCustom={"cart_carousel"}
        dotType="circle"
        options={{
          itemsPerPage: 1,
          loop: true,
        }}
      >
        {products.map((product) => (
          <div className={styles.cartCollectionContainer} key={product.node.id}>
            <figure className={styles.cartCollectionImgContainer}>
              <img
                className={styles.cartCollectionImage}
                src={product.node.image[0]?.url}
                alt={product.node.isVariantOf?.name || "Produto"}
              />
            </figure>
            <div className={styles.cartCollectionContentContainer}>
              <span className={styles.cartCollectionTitle}>
                {product.node.isVariantOf?.name}
              </span>
              <div className={styles.cartCollectionPriceContainer}>
                <span className={styles.cartCollectionPrice}>
                  R$ {product.node.offers?.lowPrice},00{" "}
                </span>
                <AddToCartButton
                  product={product.node}
                  quantity={1}
                  selectedItems={[]}
                  text="ADICIONAR"
                />
              </div>
              <div className={styles.cartCollectionSelectContainer}></div>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default CartCollection;
