import React from "react";
import styles from "./ProductGridSkeleton.module.scss";

interface ProductGridSkeletonProps {
  children: React.ReactNode;
  loading: boolean;
  aspectRatio?: number;
}

const ProductGridSkeleton: React.FC<ProductGridSkeletonProps> = ({
  children,
  loading,
  aspectRatio = 1,
}) => {
  if (!loading) {
    return <>{children}</>;
  }

  return (
    <div className={styles.container}>
      {Array.from({ length: 20 }, (_, index) => (
        <div key={index} className={styles.skeletonItem}>
          <div
            className={styles.skeletonImage}
            style={{ aspectRatio }}
          />
          <div className={styles.skeletonContent}>
            <div className={styles.skeletonTitle} />
            <div className={styles.skeletonPrice} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGridSkeleton;
