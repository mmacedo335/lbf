import { ParsedUrlQuery } from "querystring";

interface OutputDataSearch {
  sort: string;
  selectedFacets: { key: string; value: string }[];
  term: null;
  base: string;
  page: number;
}

export function transformQueryToOutput(
  query: ParsedUrlQuery
): OutputDataSearch {
  const selectedFacets: { key: string; value: string }[] = [];

  for (const key in query) {
    if (
      Object.prototype.hasOwnProperty.call(query, key) &&
      key !== "slug" &&
      key !== "sort" &&
      key !== "page" &&
      key !== "facets"
    ) {
      const value = query[key];
      if (Array.isArray(value)) {
        value.forEach((val: string) => {
          selectedFacets.push({ key, value: val });
        });
      } else if (typeof value === "string") {
        selectedFacets.push({ key, value });
      }
    }
  }

  const base = Array.isArray(query.slug) ? `/${query.slug.join("/")}` : "";

  return {
    sort: query.sort ? query.sort.toString() : "score_desc",
    selectedFacets,
    term: null,
    base,
    page: parseInt(query.page as string, 10) || 0,
  };
}
