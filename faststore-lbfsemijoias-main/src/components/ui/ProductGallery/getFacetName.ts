export function getFacetName(facetValue: string, facets: FacetProps[]) {
  return (
    facets
      .flatMap((facet: any) => facet?.values ?? [])
      .find((value: any) => value.value === facetValue)?.label ?? facetValue
  );
}

export interface FacetProps {
  __typename: string;
  key: string;
  label: string;
  values?: FacetValue[];
  max?: FacetRange;
  min?: FacetRange;
}

export interface FacetValue {
  label: string;
  quantity: number;
  selected: boolean;
  value: string;
}

export interface FacetRange {
  absolute: number;
  selected: number;
}
