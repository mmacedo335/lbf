import style from "./Flag.module.scss";
import { DiscountFlagProps } from "./types";

const DiscountFlag = ({ listPrice, price }: DiscountFlagProps) => {
  return (
    <p className={style.discountFlag}>
      {Math.round(100 - (price / listPrice) * 100)}% OFF
    </p>
  );
};

export default DiscountFlag;
