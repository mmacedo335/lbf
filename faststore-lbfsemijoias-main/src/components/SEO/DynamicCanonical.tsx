import Head from "next/head";
import { useSearch } from "@faststore/sdk";
import { isPLP, PLPContext, SearchPageContext, usePage } from "@faststore/core";

const DynamicCanonical = () => {
  const context = usePage<SearchPageContext | PLPContext>();
  const {
    state: { base, page },
  } = useSearch();

  if (!isPLP(context)) return null;
  const canonicalUrl = `https://www.lbfjoias.com.br${base}${
    page <= 0 ? "" : `?page=${page}`
  }`;
  return (
    <Head>
      <link key="canonical" rel="canonical" href={canonicalUrl} />
      <meta key="og:url" property="og:url" content={canonicalUrl ?? ''} />

    </Head>
  );
};

export default DynamicCanonical;
