import { print, type GraphQLResolveInfo } from "graphql";
import type { Resolver, StoreProductRoot,StoreCollectionRoot } from "@faststore/api";
import buyTogetherResolver from "./buyTogether";
import { availableInstallments } from "./availableInstallments";
import { flagHighLights } from "./flagHighLights";
import { productLink } from "./productLink";
import { productVideos } from "./productVideos";
import { discountHighlights } from "./discountHighlights";
import { metaDescription } from "./metaDescription";
import { StoreCollection } from "@faststore/api/dist/esm/src/platforms/vtex/resolvers/collection";

type StoreSeo = {
  title?: string | null;
  description?: string | null;
  canonical?: string | null;
  page?:string| null
};

const toCanonicalPath = (value: string) => {
  const trimmed = value.trim();

  if (!trimmed) {
    return null;
  }

  // If an absolute URL shows up here, keep only the pathname.
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      return new URL(trimmed).pathname || '/';
    } catch {
      // fallthrough
    }
  }

  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
};

const toUrlPathname = (value: unknown) => {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  // When VTEX returns `store.com.br/foo/bar`, we can still use URL parsing.
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : trimmed.startsWith('/')
      ? `https://example.com${trimmed}`
      : `https://${trimmed}`;

  try {
    return new URL(candidate).pathname || '/';
  } catch {
    return null;
  }
};

const toSeoTitle = (value: unknown) => {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed : null;
};
type Collection = AllCollections & {
  highlight: boolean;
};

type AllCollections = {
  id: string;
  name: string;
};




const ioGraphQLUrl = `https://lbfsemijoias.myvtex.com/_v/private/graphql/v1`;

const collections: Resolver<StoreProductRoot, {}, Collection[]> = (root) => {
  const collections = root.isVariantOf
    .productClusters as unknown as AllCollections[];
  const highlightCollections = root.isVariantOf
    .clusterHighlights as AllCollections[];

  return collections.map((collection) => ({
    id: collection.id,
    name: collection.name,
    highlight: highlightCollections.some(
      (highlightCollection) => highlightCollection.id === collection.id
    ),
  }));
};

const seo: Resolver<StoreProductRoot, {}, Promise<StoreSeo | null>> = async (
  root
) => {
  const rootSkuId = root.itemId ?? null;
  const rootName = root.nameComplete ?? null;
  const title =
    toSeoTitle(rootName);


  const canonicalFromLink = toCanonicalPath(productLink(root) ?? '');

  const canonical = canonicalFromLink ? `${canonicalFromLink.replace(/\/p(?!.*\/p)/, `-${rootSkuId}/p`)}`
    : null;
  const description = await metaDescription(root);

  if (!description && !title && !canonical) {
    return null;
  }

  return {
    title,
    canonical,
    description: description ?? null,
  };
};

const collectionSeo: Resolver<StoreCollectionRoot,{}, StoreSeo> = (root,_,ctx,info) => {
  
  const title =
    toSeoTitle(
      (root as unknown as { title?: unknown; Title?: unknown }).title ??
        (root as unknown as { title?: unknown; Title?: unknown }).Title ??
        (root as unknown as { name?: unknown }).name
    ) ?? '';

  const description =
    toSeoTitle(
      (root as unknown as { metaTagDescription?: unknown; MetaTagDescription?: unknown })
        .metaTagDescription ??
        (root as unknown as { metaTagDescription?: unknown; MetaTagDescription?: unknown })
          .MetaTagDescription
    ) ?? '';

  const pathname = toUrlPathname((root as unknown as { url?: unknown }).url);
  const canonical = toCanonicalPath(pathname ?? '') ?? '';
    
  return {
    title,
    description,
    canonical,
  };
};


const nativeIOResolver: Resolver = async (
  root,
  args,
  ctx,
  info: GraphQLResolveInfo
) => {
  const options: RequestInit = {
    method: "POST",
    headers: {
      cookie: ctx.headers.cookie,
      accept: "application/json",
      "content-type": "application/json",
      "x-b2b-senderapp": "vtex.b2b-organizations@1.x",
    },
    body: JSON.stringify({
      query: print(info.operation).replace(/(\r\n|\n|\r)/gm, ""),
      variables: args ?? {},
    }),
  };

  const response = await fetch(ioGraphQLUrl, options);

  const { data, errors } = (await response.json()) as {
    data?: Record<string, unknown>;
    errors: Array<{
      message: string;
      extensions: unknown;
      operationId: string;
      requestId: string;
    }>;
  };

  if (errors && errors.length > 0) {
    throw new Error(errors[0].message);
  }

  return data?.[info.fieldName];
};

const resolvers = {
   StoreCollection: {
    seo: collectionSeo,
    // meta:metaSeo,
  },
  StoreProduct: {
    collections,
    seo,
    availableInstallments,
    flagHighLights,
    productLink,
    discountHighlights,
    productVideos,
    metaDescription,
  },
  ...buyTogetherResolver,
  Query: {
    getWishlist: nativeIOResolver,
    getWishlistsByEmail: nativeIOResolver,
  },

  Mutation: {
    createWishlist: nativeIOResolver,
    updateWishlist: nativeIOResolver,
    deleteWishlist: nativeIOResolver,
  },
};

export default resolvers;
