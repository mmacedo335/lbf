import { setFacet, toggleFacet, useSearch } from "@faststore/sdk";

import {
  Filter as UIFilter,
  FilterFacetBoolean as UIFilterFacetBoolean,
  FilterFacetBooleanItem as UIFilterFacetBooleanItem,
  FilterFacetRange as UIFilterFacetRange,
  FilterFacets as UIFilterFacets,
} from "@faststore/ui";
import type { Filter_FacetsFragment } from "@generated/graphql";
import { useFormattedPrice } from "src/sdk/product/useFormattedPrice";
import { useFilter } from "src/sdk/search/useFilter";
import { formatPrice } from "../../utils/formatPrice";


interface Props {
  /**
   * The array that represents the details of every facet.
   */
  facets: Filter_FacetsFragment[];
  /**
   * ID to find this component in testing tools (e.g.: cypress,
   * testing-library, and jest).
   */
  testId?: string;
  /**
   * Title for the `FilterDesktop` component.
   */
  title?: string;
}

function FilterDesktop({
  facets,
  testId = "",
  dispatch,
  expanded,
}: Props & ReturnType<typeof useFilter>) {
  const { resetInfiniteScroll, state, setState } = useSearch();
  
  const handleAccordionChange = (idx: number) => {
    const arrayExpanded = Array.from(expanded);
    const hasIdxOpen = arrayExpanded.includes(idx);
    arrayExpanded.forEach((idxArray) => {
      dispatch({ type: "toggleExpanded", payload: idxArray });
    });
    if (!hasIdxOpen) {
      dispatch({ type: "toggleExpanded", payload: idx });
    }
  };
const newFacets = facets.filter(facet => facet.label !== "Departamento" && facet.label !== "Categoria");

  return (
    <>
    <UIFilter
      testId={`desktop-${testId}`}
      title={""}
      indicesExpanded={expanded}
      onAccordionChange={handleAccordionChange}
    >
      {newFacets.map((facet, index) => {
        const { __typename: type, label } = facet;
        const isExpanded = expanded.has(index);



        if (["Subcategoria", "Marca"].includes(label)) return null;

        return (
          <UIFilterFacets
            key={`${testId}-${label}-${index}`}
            testId={`${testId}-${label}`}
            index={index}
            type={type}
            label={label}
          >
            {type === "StoreFacetBoolean" && isExpanded && (
              <UIFilterFacetBoolean>
                {facet.values.map((item) => {
                  const {label} = item
                  const labelFormatted = label.toLocaleLowerCase().includes('lbf') ? label.replace(/lbf/i,'LBF') : label
                  return (
                    <UIFilterFacetBooleanItem
                      key={`${testId}-${facet.label}-${item.label}`}
                      id={`${testId}-${facet.label}-${item.label}`}
                      testId={testId}
                      onFacetChange={(facet) => {
                        setState({
                          ...state,
                          selectedFacets: toggleFacet(
                            state.selectedFacets,
                            facet
                          ),
                          page: 0,
                        });
                        resetInfiniteScroll(0);
                      }}
                      selected={item.selected}
                      value={item.value}
                      quantity={item.quantity}
                      facetKey={facet.key}
                      label={labelFormatted}
                    />
                  );
                })}
              </UIFilterFacetBoolean>
            )}
            {type === "StoreFacetRange" && isExpanded && (
              <UIFilterFacetRange
                facetKey={facet.key}
                min={facet.min}
                max={facet.max}
                formatter={
                  facet.key.toLowerCase() === "price"
                    ? useFormattedPrice
                    : formatPrice
                }
                onFacetChange={(facet) => {
                  setState({
                    ...state,
                    selectedFacets: setFacet(state.selectedFacets, facet, true),
                    page: 0,
                  });
                  resetInfiniteScroll(0);
                }}
              />
            )}
          </UIFilterFacets>
        );
      })}
      
    </UIFilter>
    </>
  );
}

export default FilterDesktop;
