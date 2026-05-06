import { useProductsQuery } from "@faststore/core";
import { usePDP } from "src/sdk/overrides/PageProvider";
import { useEffect, useState } from "react";
import styles from "./SimilarProducts.module.scss";

export const normalizeString = (str: string) => {
  if (!str) return "";

  // Substituir barras por espaços primeiro
  const withSpaces = str.replace(/[\/\\]/g, " ");

  // Normalizar, remover acentos e caracteres especiais
  const normalized = withSpaces
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s]/gi, "");

  // Converter para minúsculas e substituir sequências de espaços por underscores
  return normalized.toLowerCase().replace(/[\s-]+/g, "_");
};

const SimilarProductsSku = ({
  dataColors,
}: {
  dataColors: {
    colorHexPrimary: string;
    colorHexSecondary: string;
    colorNamePrimary: string;
    colorNameSecondary: string;
  }[];
}) => {
  const context = usePDP();
  const product = context?.data?.product;
  const [isLoading, setIsLoading] = useState(true);
  const [timeoutReached, setTimeoutReached] = useState(false);
  // Estado para armazenar o número de skeletons a serem exibidos
  const [skeletonCount, setSkeletonCount] = useState(3); // valor padrão inicial

  const productGroupID = product?.isVariantOf?.productGroupID;

  const similar = useProductsQuery({
    selectedFacets: [
      {
        key: "accessories",
        value: productGroupID ?? "",
      },
    ],
    first: 10,
    after: "0",
  });

  const similarSku = similar?.search?.products?.edges;

  useEffect(() => {
    if (similarSku && similarSku.length > 0) {
      // Quando os dados chegarem, atualizamos o número de skeletons
      // para corresponder ao número de itens carregados
      setSkeletonCount(similarSku.length);
      setIsLoading(false);
    } else if (timeoutReached) {
      setIsLoading(false);
    }
  }, [similarSku, timeoutReached]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!similarSku || similarSku.length === 0) {
        setTimeoutReached(true);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [similarSku]);

  // Renderizamos os produtos similares ou os skeletons
  return isLoading ? (
    // Se estiver carregando, exibimos os skeletons com a quantidade apropriada
    <>
      {Array(skeletonCount)
        .fill(null)
        .map((_, index) => (
          <div
            className={`${styles.sku_link_container} ${styles.outra_classe}`}
            key={`skeleton-${index}`}
            style={{ marginRight: "12px" }}
          >
            <div className={styles.skeleton_circle}></div>
          </div>
        ))}
    </>
  ) : (
    <>
      {similarSku &&
        similarSku.length > 0 &&
        similarSku.map((item, index) => {
          const propertyValue =
            (item?.node?.additionalProperty &&
              Array.isArray(item.node.additionalProperty) &&
              item.node.additionalProperty.length > 1 &&
              item.node.additionalProperty.find((item) => item.name == "Cor")
                ?.value) ||
            "";

          const [primaryColor, secondaryColor] = propertyValue?.includes("/")
            ? propertyValue
                ?.split("/")
                .map((item: string) => item.trim().toLowerCase())
            : [propertyValue?.toLowerCase(), ""];

          const backgroundColor = dataColors?.find(
            (item) =>
              item?.colorNamePrimary?.toLowerCase() ===
              primaryColor?.toLowerCase()
          );
          const backgroundColorSecondary = dataColors?.find(
            (item) =>
              item?.colorNameSecondary?.toLowerCase() ===
              secondaryColor?.toLowerCase()
          );

          return (
            <div className={styles.sku_link_container} key={index}>
              <a
                style={{ backgroundColor: backgroundColor?.colorHexPrimary }}
                href={`/${item.node.slug}/p`}
                className={`${styles.sku_link || ""}`}
              >
                {backgroundColorSecondary && (
                  <span
                    style={{
                      content: '""',
                      position: "absolute",
                      left: "5px",
                      top: "5px",
                      right: "5px",
                      bottom: "5px",
                      borderRadius: "50%",
                      backgroundImage: `linear-gradient(135deg, ${
                        backgroundColor?.colorHexPrimary ?? "#fff"
                      } 50%, ${
                        backgroundColorSecondary?.colorHexSecondary
                      } 50%)`,
                      zIndex: 1,
                    }}
                  />
                )}
              </a>
            </div>
          );
        })}
    </>
  );
};

export default SimilarProductsSku;
