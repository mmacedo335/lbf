import type { SearchEvent, SearchState } from "@faststore/sdk";
import { sendAnalyticsEvent } from "@faststore/sdk";

// LBF Tracking - Busca
const trackBuscouProduto = (termo: string) => {
  if (typeof window === "undefined") return;

  const event = {
    event: "buscou-produto",
    timestamp: Date.now(),
    page_path: window.location.pathname,
    browser: navigator.userAgent.includes("Chrome") ? "Chrome" : "Other",
    dispositivo:
      /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      )
        ? "Mobile"
        : "Desktop",
    sistema_operacional: navigator.userAgent.includes("Windows")
      ? "Windows"
      : "Other",
    utm_source: sessionStorage.getItem("utm_source") || undefined,
    utm_medium: sessionStorage.getItem("utm_medium") || undefined,
    utm_campaign: sessionStorage.getItem("utm_campaign") || undefined,
    termo,
  };

  if ((window as any).dataLayer) {
    (window as any).dataLayer.push(event);
  }
};
import type {
  SearchInputFieldProps as UISearchInputFieldProps,
  SearchInputFieldRef as UISearchInputFieldRef,
} from "@faststore/ui";
import {
  SearchProviderContextValue,
  SearchInput as UISearchInput,
  SearchInputField as UISearchInputField,
} from "@faststore/ui";
import { useRouter } from "next/router";
import type { CSSProperties } from "react";
import {
  Suspense,
  forwardRef,
  lazy,
  useDeferredValue,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import { formatSearchPath } from "src/sdk/search/formatSearchPath";
import useSearchHistory from "src/sdk/search/useSearchHistory";
import useSuggestions from "src/sdk/search/useSuggestions";
import useOnClickOutside from "src/sdk/ui/useOnClickOutside";

import Search from "../../assets/Search.svg";
import Image from "next/image";

import styles from "./Search.module.scss";
import SearchDropdown from "../SearchDropdown";

const MAX_SUGGESTIONS = 5;

export type SearchInputProps = {
  onSearchClick?: () => void;
  buttonTestId?: string;
  containerStyle?: CSSProperties;
  onFocusChange?: (active: boolean) => void;
  onRequestClose?: () => void;
  isOpen?: boolean;
  placeholder?: string;
  sort?: string;
} & Omit<UISearchInputFieldProps, "onSubmit">;

export type SearchInputRef = UISearchInputFieldRef & {
  resetSearchInput: () => void;
};

const sendAnalytics = async (term: string) => {
  // Evento padrão do FastStore
  sendAnalyticsEvent<SearchEvent>({
    name: "search",
    params: { search_term: term },
  });

  // Evento custom LBF
  trackBuscouProduto(term);
};

const SearchInput = forwardRef<SearchInputRef, SearchInputProps>(
  function SearchInput(
    {
      onSearchClick,
      buttonTestId = "fs-search-button",
      containerStyle,
      sort,
      placeholder,
      isOpen,
      onRequestClose,
      onFocusChange,
      ...otherProps
    },
    ref
  ) {
    const [searchQuery, setSearchQuery] = useState<string>("");
    const searchQueryDeferred = useDeferredValue(searchQuery);
    const [searchDropdownVisible, setSearchDropdownVisible] =
      useState<boolean>(false);

    const searchRef = useRef<HTMLDivElement>(null);
    const { addToSearchHistory } = useSearchHistory();
    const router = useRouter();

    useImperativeHandle(ref, () => ({
      resetSearchInput: () => setSearchQuery(""),
    }));

    // useEffect(() => {
    //   if (searchRef.current) {
    //     const inputElement = searchRef.current.querySelector("input");
    //     if (inputElement) {
    //       inputElement.focus();
    //     }
    //   }
    // }, []);

    useEffect(() => {
      if (typeof isOpen === "boolean") {
        setSearchDropdownVisible(isOpen);
      }
    }, [isOpen]);

    const onSearchSelection: SearchProviderContextValue["onSearchSelection"] = (
      term,
      path
    ) => {
      addToSearchHistory({ term, path });
      sendAnalytics(term);
      setSearchDropdownVisible(false);
      setSearchQuery(term);
      onFocusChange?.(false);
      onRequestClose?.();
    };

    const { data, error } = useSuggestions(searchQueryDeferred);
    const terms = (data?.search.suggestions.terms ?? []).slice(
      0,
      MAX_SUGGESTIONS
    );
    const products = (data?.search.suggestions.products ?? []).slice(0, 4);
    const isLoading = !error && !data;

    const handleClose = () => {
      setSearchDropdownVisible(false);
      onFocusChange?.(false);
      onRequestClose?.();
    };

    return (
      <UISearchInput
        ref={searchRef}
        visibleDropdown={searchDropdownVisible}
        onSearchSelection={onSearchSelection}
        term={searchQueryDeferred}
        terms={terms}
        products={products}
        isLoading={isLoading}
        className={styles.searchRoot}
      >
        <UISearchInputField
          ref={ref}
          className={styles.inputSearch}
          buttonProps={{
            onClick: onSearchClick,
            testId: buttonTestId,
          }}
          style={{
            border: "1px solid #857874",
            borderRadius: "20px",
            padding: "11px 20px",
            height: "40px",
            color: "#857874",
            outline: "none",
            fontSize: "14px",
            fontWeight: "500",
            letterSpacing: "1.5px",
            fontFamily: "Montserrat",
          }}
          buttonIcon={<Image {...Search} alt="Buscar" width={20} height={20} />}
          placeholder={placeholder}
          onChange={(e) => setSearchQuery(e.target.value)}
          onSubmit={(term) => {
            const path = formatSearchPath({
              term,
              sort: sort as SearchState["sort"],
            });

            onSearchSelection(term, path);
            router.push(path);
          }}
          onFocus={() => {
            setSearchDropdownVisible(true);
            onFocusChange?.(true);
          }}
          value={searchQuery}
          {...otherProps}
        />

        {searchDropdownVisible && (
          <button
            type="button"
            aria-label="Fechar busca"
            className={styles.closeBtn}
            onClick={handleClose}
          ></button>
        )}

        {searchDropdownVisible && (
          <Suspense fallback={null}>
            <SearchDropdown
              loading={isLoading}
              sort={sort}
              setSearchDropdownVisible={(v: any) => {
                setSearchDropdownVisible(v);
                if (!v) {
                  onFocusChange?.(false);
                  onRequestClose?.();
                }
              }}
            />
          </Suspense>
        )}
      </UISearchInput>
    );
  }
);

export default SearchInput;
