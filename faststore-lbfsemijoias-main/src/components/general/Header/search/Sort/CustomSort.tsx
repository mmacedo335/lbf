import { useSearch } from "@faststore/sdk";
import { SelectField } from "@faststore/ui";
import styles from "./CustomSort.module.scss";

const CustomOptionsMap = {
  score_desc: "Relevância",
  release_desc: "Data de lançamento",
  price_asc: "Menor preço",
  price_desc: "Maior preço",
  orders_desc: "Mais vendidos",
  discount_desc: "Melhor desconto",
  name_asc: "Nome, A-Z",
  name_desc: "Nome, Z-A",
};

const keys = Object.keys(CustomOptionsMap) as Array<
  keyof typeof CustomOptionsMap
>;

export interface CustomSortProps {
  label?: string;
  options?: Partial<typeof CustomOptionsMap>;
  className?: string;
  showLabel?: boolean;
  variant?: "default" | "minimal" | "custom";
}

function CustomSort({
  label = "",
  options = CustomOptionsMap,
  className = "",
  showLabel = false,
  variant = "default",
}: CustomSortProps) {
  const { state, setState } = useSearch();

  const optionsMap = Object.keys(options).reduce(
    (acc: any, currentKey: any) => {
      acc[currentKey] =
        (options as any)[currentKey as any] ??
        (CustomOptionsMap as any)[currentKey as any];
      return acc;
    },
    {}
  );

  const getVariantClass = () => {
    switch (variant) {
      case "minimal":
        return styles.minimal;
      case "custom":
        return styles.custom;
      default:
        return styles.default;
    }
  };

  return (
    <div
      className={`${styles.sortContainer} ${getVariantClass()} ${className}`}
    >
      {/* {showLabel && (
        <label htmlFor="custom-sort-select" className={styles.label}>
          {label}
        </label>
      )} */}
      <SelectField
        id="custom-sort-select"
        className={`${styles.selectField} ${getVariantClass()}`}
        label={showLabel ? label : undefined}
        options={optionsMap}
        onChange={(e) => {
          const sort = keys[e.target.selectedIndex] || "score_desc";
          setState({
            ...state,
            sort,
            page: 0,
          });
        }}
        value={state.sort || "score_desc"}
        testId="custom-search-sort"
      />
    </div>
  );
}

export default CustomSort;
