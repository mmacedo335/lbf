import { useSearch } from "@faststore/sdk";
import { useState, useRef, useEffect } from "react";
import styles from "./CustomDropdown.module.scss";
import { SearchSort } from "@faststore/sdk/dist/types";
import SortModal from "./SortModal";
import { useSortModal } from "../../../../../hooks/useSortModal";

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

export interface CustomDropdownProps {
  label?: string;
  options?: Partial<Record<SearchSort, string>>;
  className?: string;
  showLabel?: boolean;
  variant?: "default" | "minimal" | "custom";
  placeholder?: string;
}

function CustomDropdown({
  label = "",
  options = CustomOptionsMap,
  className = "",
  showLabel = false,
  variant = "default",
  placeholder = "Selecionar ordenação",
}: CustomDropdownProps) {
  const { state, setState } = useSearch();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isSortModalOpen, openSortModal, closeSortModal } = useSortModal();

  const keys = allKeys.filter(
    (k) => (options?.[k] ?? CustomOptionsMap[k]) !== undefined,
  );
  const optionsMap: Record<SortKey, string> = keys.reduce((acc, k) => {
    acc[k] = options?.[k] ?? CustomOptionsMap[k]!;
    return acc;
  }, {} as Record<SortKey, string>);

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

  const isCurrent = (k: SortKey) => state.sort === k;
  const currentKey = (keys as SearchSort[]).find((k) => k === state.sort);

  const isMobile = typeof window !== "undefined" && window.innerWidth <= 1024;

  const currentLabel = isMobile
    ? "Ordenar"
    : currentKey
    ? optionsMap[currentKey as SortKey]
    : placeholder;

  const handleSelect = (sortKey: SortKey) => {
    setState({
      ...state,
      sort: sortKey,
      page: 0,
    });
    setIsOpen(false);
  };

  const handleButtonClick = () => {
    const isMobile = window.innerWidth <= 1024;

    if (isMobile) {
      openSortModal();
    } else {
      setIsOpen(!isOpen);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`${styles.sortContainer} ${getVariantClass()} ${className}`}
    >
      {showLabel && <label className={styles.label}>{label}</label>}

      <div className={styles.dropdownWrapper} ref={dropdownRef}>
        <button
          type="button"
          className={`${styles.dropdownButton} ${isOpen ? styles.open : ""}`}
          onClick={handleButtonClick}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          role="combobox"
        >
          <span className={styles.buttonText}>{currentLabel}</span>
          <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="6,9 12,15 18,9" />
            </svg>
          </span>
        </button>

        {isOpen && (
          <div className={styles.dropdownMenu} role="listbox">
            {(Object.entries(optionsMap) as Array<[SortKey, string]>).map(
              ([key, text]) => (
                <button
                  key={key}
                  type="button"
                  className={`${styles.optionButton} ${
                    isCurrent(key) ? styles.selected : ""
                  }`}
                  onClick={() => handleSelect(key)}
                  role="option"
                  aria-selected={isCurrent(key)}
                >
                  <span className={styles.optionText}>{text}</span>
                  {isCurrent(key) && (
                    <span className={styles.checkIcon}>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="20,6 9,17 4,12" />
                      </svg>
                    </span>
                  )}
                </button>
              ),
            )}
          </div>
        )}
      </div>

      <SortModal
        isOpen={isSortModalOpen}
        onClose={closeSortModal}
        options={options}
        title="Ordenar por"
        applyButtonLabel="Aplicar"
      />
    </div>
  );
}

export default CustomDropdown;
