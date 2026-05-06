export type ProductsQueryVariablesProps = Exact<{
  first: Scalars["Int"];
  after: InputMaybe<Scalars["String"]>;
  sort: StoreSort;
  term: Scalars["String"];
  selectedFacets: Array<IStoreSelectedFacet> | IStoreSelectedFacet;
}>;

export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  ActiveVariations: any;
  CustomFields: any;
  EmarsysProduct: any;
  FormattedVariants: any;
  ObjectOrString: any;
  SlugsMap: any;
  VariantsByName: any;
};

export type InputMaybe<T> = Maybe<T>;

export type Maybe<T> = T | null;

export type StoreSort =
  /** Sort by discount value, from highest to lowest. */
  | "discount_desc"
  /** Sort by name, in alphabetical order. */
  | "name_asc"
  /** Sort by name, in reverse alphabetical order. */
  | "name_desc"
  /** Sort by orders, from highest to lowest. */
  | "orders_desc"
  /** Sort by price, from lowest to highest. */
  | "price_asc"
  /** Sort by price, from highest to lowest. */
  | "price_desc"
  /** Sort by release date, from  highest to lowest. */
  | "release_desc"
  /** Sort by product score, from highest to lowest. */
  | "score_desc";

export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};

export type IStoreSelectedFacet = {
  /** Selected search facet key. */
  key: Scalars["String"];
  /** Selected search facet value. */
  value: Scalars["String"];
};
