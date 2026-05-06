import { useSearch } from "@faststore/sdk";
import { SelectField } from "@faststore/ui";

const OptionsMap = {
  score_desc: "Relevância",
  release_desc: "Data de lançamento",
  price_asc: "Menor preço",
  price_desc: "Maior preço",
  orders_desc: "Mais vendidos",
  discount_desc: "Melhor desconto",
  name_asc: "Nome, A-Z",
  name_desc: "Nome, Z-A",
};

const keys = Object.keys(OptionsMap) as Array<keyof typeof OptionsMap>;
export interface SortProps {
  label?: string;
  options?: {
    price_desc?: string;
    price_asc?: string;
    orders_desc?: string;
    name_asc?: string;
    name_desc?: string;
    release_desc?: string;
    discount_desc?: string;
    score_desc?: string;
  };
}

function Sort({ label = "ORDENAR POR", options = OptionsMap }: SortProps) {
  const { state, setState } = useSearch();

  const optionsMap = Object.keys(options).reduce(
    (acc: any, currentKey: any) => {
      acc[currentKey] =
        (options as any)[currentKey as any] ??
        (OptionsMap as any)[currentKey as any];
      return acc;
    },
    {}
  );

  return (
    <SelectField
      id="sort-select"
      className="sort / text__title-mini-alt"
      label={label}
      options={optionsMap}
      onChange={(e) => {
        const sort = keys[e.target.selectedIndex];

        setState({
          ...state,
          sort,
          page: 0,
        });
      }}
      value={state.sort}
      testId="search-sort"
    />
  );
}

export default Sort;
