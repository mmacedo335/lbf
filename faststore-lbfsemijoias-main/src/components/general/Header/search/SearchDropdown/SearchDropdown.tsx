import {
  SearchProducts,
  SearchAutoComplete as UISearchAutoComplete,
  SearchAutoCompleteTerm as UISearchAutoCompleteTerm,
  SearchDropdown as UISearchDropdown,
  useSearch,
} from "@faststore/ui";

import SearchHistory from "../SearchHistory";
import { SearchTop } from "../SearchTop";

import { SearchState } from "@faststore/sdk";
import { ProductSummary_ProductFragment } from "@generated/graphql";
import { formatSearchPath } from "src/sdk/search/formatSearchPath";
import ShelfItem from "../../../Shelf/ShelfItemBusca";
import Link from "next/link";
// import CloseIcon from "../../../../pdp/CustomProductDetails/icons/Close";

interface SearchDropdownProps {
  sort: any;
  setSearchDropdownVisible: any;
  loading: any;
} 

function SearchDropdown({
  sort,
  setSearchDropdownVisible,
  loading,
  ...otherProps
}: SearchDropdownProps) {
  const {
    values: { onSearchSelection, products, term, terms },
  } = useSearch();

  return (
    <UISearchDropdown {...otherProps}>
      <button
        data-fs-close-icon
        onClick={() => setSearchDropdownVisible(false)}
      ></button>
      <SearchHistory sort={sort} />
      <SearchTop sort={sort} />
      <UISearchAutoComplete>
        {terms?.map(({ value: suggestion }) => (
          <UISearchAutoCompleteTerm
            key={suggestion}
            term={term}
            suggestion={suggestion}
            linkProps={{
              href: formatSearchPath({
                term: suggestion,
                sort: sort as SearchState["sort"],
              }),
              onClick: () =>
                onSearchSelection?.(
                  suggestion,
                  formatSearchPath({
                    term: suggestion,
                    sort: sort as SearchState["sort"],
                  })
                ),
            }}
          />
        ))}
      </UISearchAutoComplete>
      {products?.length ? (
        <div data-fs-product-list>
          <SearchProducts title={`PRODUTOS SUGERIDOS PARA ${term}`}>
            {products.map((product: ProductSummary_ProductFragment) => {
              return (
                <ShelfItem
                  availableInstallments={[]}
                  collections={[]}
                  aspectRatio={1}
                  key={product.id}
                  {...product}
                  name={product.isVariantOf.name}
                />
              );
            })}
          </SearchProducts>
          {/* <Link href={formatSearchPath({ term, sort })} data-fs-search-see-all>
            Ver todos os resultados
          </Link> */}
        </div>
      ) : (
        <>
          {terms.length && term ? (
            <div data-fs-product-list>
              <ol style={{ gap: "10px" }}>
                <ShelfSkeleton />
                <ShelfSkeleton />
                <ShelfSkeleton />
              </ol>
            </div>
          ) : (
            <>
              {!terms.length && !products.length && !loading && (
                <div data-not-found>
                  <p>
                    <strong>Ops, nenhum resultado encontrado</strong>
                  </p>
                  <p>{`Não encontramos nada para "${term}".`}</p>
                  <p>
                    Tente usar outras palavras-chave ou verificar a ortografia.
                  </p>
                </div>
              )}
            </>
          )}
        </>
      )}
    </UISearchDropdown>
  );
}

function ShelfSkeleton() {
  return (
    <div data-skeleton-container>
      <div data-skeleton-image></div>
      <div data-skeleton-text></div>
      <div data-skeleton-price></div>
    </div>
  );
}

export default SearchDropdown;
