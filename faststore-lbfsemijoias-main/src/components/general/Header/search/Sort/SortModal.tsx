import { useSearch } from "@faststore/sdk";
import { useState, useEffect } from "react";
import { SearchSort } from "@faststore/sdk/dist/types";
import { FilterSlider as UIFilterSlider } from "@faststore/ui";
import styles from "./SortModal.module.scss";

const CustomOptionsMap = {
  score_desc: "Relevância",
  release_desc: "Data de lançamento",
  price_asc: "Menor preço",
  price_desc: "Maior preço",
  orders_desc: "Mais vendidos",
  discount_desc: "Melhor desconto",
  name_asc: "Nome, A-Z",
  name_desc: "Nome, Z-A",
} as const as Partial<Record<SearchSort, string>>;

type SortKey = keyof typeof CustomOptionsMap;
const allKeys = Object.keys(CustomOptionsMap) as SortKey[];

export interface SortModalProps {
  testId?: string;

  title?: string;

  applyButtonLabel?: string;

  options?: Partial<Record<SearchSort, string>>;

  isOpen: boolean;

  onClose: () => void;
}

function SortModal({
  testId = "sort-modal",
  title = "Ordenar por",
  applyButtonLabel = "Aplicar",
  options = CustomOptionsMap,
  isOpen,
  onClose,
}: SortModalProps) {
  const { state, setState } = useSearch();
  const [selectedSort, setSelectedSort] = useState<SortKey | null>(null);

  const keys = allKeys.filter(
    (k) => (options?.[k] ?? CustomOptionsMap[k]) !== undefined
  );
  const optionsMap: Record<SortKey, string> = keys.reduce((acc, k) => {
    acc[k] = options?.[k] ?? CustomOptionsMap[k]!;
    return acc;
  }, {} as Record<SortKey, string>);

  useEffect(() => {
    const currentKey = (keys as SearchSort[]).find((k) => k === state.sort);
    setSelectedSort((currentKey as SortKey) || keys[0]);
  }, []);

  const handleSelect = (sortKey: SortKey) => {
    setSelectedSort(sortKey);
  };

  const handleApply = () => {
    if (selectedSort) {
      setState({
        ...state,
        sort: selectedSort,
        page: 0,
      });
    }
    onClose();
  };

  const handleClose = () => {
    const currentKey = (keys as SearchSort[]).find((k) => k === state.sort);
    setSelectedSort((currentKey as SortKey) || keys[0]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <UIFilterSlider
      overlayProps={{
        className: `section ${styles.section} section-sort-modal`,
        onClick: (e: React.MouseEvent) => {
          if (e.target === e.currentTarget) {
            handleClose();
          }
        },
      }}
      title={title}
      size="partial"
      direction="rightSide"
      clearBtnProps={{
        variant: "secondary",
        onClick: () => {},
        children: "",
        style: { display: "none" },
      }}
      applyBtnProps={{
        variant: "primary",
        onClick: handleApply,
        children: applyButtonLabel,
      }}
      onClose={handleClose}
    >
      <div className={styles.sortOptions}>
        {(Object.entries(optionsMap) as Array<[SortKey, string]>).map(
          ([key, text]) => (
            <div
              key={key}
              className={`${styles.sortOption} ${
                selectedSort === key ? styles.selected : ""
              }`}
              onClick={() => handleSelect(key)}
            >
              <div className={styles.radioButton}>
                {selectedSort === key && (
                  <div className={styles.radioButtonInner} />
                )}
              </div>
              <span className={styles.optionText}>{text}</span>
            </div>
          )
        )}
      </div>
    </UIFilterSlider>
  );
}

export default SortModal;
