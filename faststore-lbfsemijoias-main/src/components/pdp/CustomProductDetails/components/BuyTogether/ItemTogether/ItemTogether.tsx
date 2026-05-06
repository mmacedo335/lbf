import { useEffect, useState } from "react";
import QuickView from "../../QuickView/QuickView";

import { useProductsQuery } from "@faststore/core";
import { useProductQuery } from 'src/sdk/product/useProductQuery';
import { useBuyTogether } from "../BuyTogether";
import { ItemTogetherProps, PropsItemTogetherLayout } from "../types";
import DesktopLayout from "./DesktopLayout";
import styles from "./ItemTogether.module.scss";
import MobileLayout from "./MobileLayout";

export default function ItemTogether({
  onChangeSize,
  originalProduct,
}: ItemTogetherProps) {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const {
    setMainImage,
    bannerCompleteSeuSonho,
    setSimilarQuantity,
    similarQuantity,
    setToastProducts
  } = useBuyTogether();
  const [selectedProduct, setSelectedProduct] = useState(originalProduct.id)
  const { data: client } = useProductQuery(selectedProduct)

  useEffect(() => {
    if(client?.product) {
      setSimilarQuantity((old) => ({ ...old, [client.product.id]: similarQuantity?.[originalProduct.id] ?? 1 }))
      onChangeSize(old => ({...old, [originalProduct.id]: client?.product}))
    }
  }, [client])

  useEffect(() => {
    if(isOpenModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpenModal])

  const similarProducts = useProductsQuery({ selectedFacets: [{ key: "similars", value: originalProduct?.isVariantOf.productGroupID ?? "" }], first: 10, after: "0" })?.search.products.edges

  const similarSizes:string[] | undefined = similarProducts?.map(({node}) => {
    return node.additionalProperty.find(prop => prop.name === "Tamanho")?.value
  })

  const preselectedSize = originalProduct.additionalProperty.find(
    (props : any) => props.name === "Tamanho"
  )?.value;
  const preselectedColor = originalProduct.additionalProperty.find(
    (props : any) => props.name === "Cor"
  )?.value;

  const setQuantitySetter = (newQuantity: number) => {
    setSimilarQuantity((old) => ({ ...old, [client?.product.id ?? ""]: newQuantity }));
  };

  const optionsSize: string[] = [preselectedSize];
  const optionsColor: string[] = [preselectedColor];

  if(similarSizes?.length) {
    optionsSize.push(...similarSizes)
  }

  const props: PropsItemTogetherLayout = {
    quantity: similarQuantity ?? {},
    currentProduct: client?.product ?? originalProduct,
    setMainImage,
    mainProductImage: bannerCompleteSeuSonho,
    setQuantity: setQuantitySetter,
    setIsOpenModal,
    preselectedSize,
    preselectedColor,
    optionsSize,
    optionsColor,
    setToastProducts,
    handleChangeSize: (option) => { 
      const selected = similarProducts?.find((product) => product.node.additionalProperty.find((prop) => prop.name === "Tamanho")?.value === option)?.node  ?? originalProduct
      setSelectedProduct(selected.id)
    }
  };

  return (
    <>
      <li className={styles.container}>
        <DesktopLayout {...props} />
        <MobileLayout {...props} />
      </li>
      {isOpenModal ? (
        <QuickView product={client?.product ?? originalProduct} setIsOpenModal={setIsOpenModal} />
      ) : null}
    </>
  );
}
