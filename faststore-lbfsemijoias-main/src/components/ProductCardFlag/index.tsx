import styles from "./ProductCardFlag.module.scss";
const ProductCardFlag = ({
  listPrice,
  price,
}: {
  listPrice: number;
  price: number;
}) => {
  const diferenca = price - listPrice;
  const porcentagemDiferenca = (diferenca / listPrice) * 100 * -1;
  return (
    <div className={styles.ProductCardFlag}>
      {porcentagemDiferenca.toFixed(0)}% OFF
    </div>
  );
};
export default ProductCardFlag;
