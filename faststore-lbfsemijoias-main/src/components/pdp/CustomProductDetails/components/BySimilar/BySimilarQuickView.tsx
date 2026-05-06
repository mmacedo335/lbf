import React from "react";

import styles from "./BySimilar.module.scss";
import { ProductDetailsFragment_ProductFragment } from "@generated/graphql";

export const BySimilar = ({
  data,
}: {
  data: ProductDetailsFragment_ProductFragment;
}) => {
  return <ul className={styles.container}></ul>;
};
