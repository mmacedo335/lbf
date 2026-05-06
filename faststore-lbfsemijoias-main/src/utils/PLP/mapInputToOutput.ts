interface InputFacet {
  key: string;
  label: string;
  values?: { selected: boolean; value: string }[];
}

interface OutputFacet {
  __typename: string;
  key: string;
  label: string;
  max?: { absolute: number; selected: number };
  min?: { absolute: number; selected: number };
  values?: {
    label: string;
    quantity?: number;
    selected: boolean;
    value: string;
  }[];
}
export function mapInputToOutput(input: InputFacet[]): OutputFacet[] {
  const output: OutputFacet[] = [];

  input.forEach((facet) => {
    if (facet.values && facet.values.length > 0) {
      if (facet.key === "price") {
        const prices = facet.values.map((value) => parseFloat(value.value));
        if (prices.length > 0) {
          const minValue = Math.min(...prices);
          const maxValue = Math.max(...prices);

          output.push({
            __typename: "StoreFacetRange",
            key: facet.key,
            label: facet.label,
            max: { absolute: maxValue, selected: maxValue },
            min: { absolute: minValue, selected: minValue },
          });
        }
      } else {
        const values = facet.values.map((value) => ({
          label: value.value.charAt(0).toUpperCase() + value.value.slice(1),
          quantity: 8,
          selected: value.selected,
          value: value.value,
        }));
        output.push({
          __typename: "StoreFacetBoolean",
          key: facet.key,
          label: facet.label,
          values: values || [],
        });
      }
    }
  });

  return output;
}
