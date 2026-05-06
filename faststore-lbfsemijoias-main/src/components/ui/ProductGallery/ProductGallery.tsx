import { useSearch } from "@faststore/sdk";
import { Suspense, lazy, useCallback } from "react";

// LBF Tracking - Departamento/Categoria
const trackAcessouDepartamento = (nomeDepartamento: string) => {
  if (typeof window === "undefined") return;

  const event = {
    event: "acessou-departamento",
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
    nome_departamento: nomeDepartamento,
  };

  if ((window as any).dataLayer) {
    (window as any).dataLayer.push(event);
  }
};

const trackAcessouCategoria = (
  nomeDepartamento: string,
  nomeCategoria: string,
  origem: string = "LBF"
) => {
  if (typeof window === "undefined") return;

  const event = {
    event: "acessou-categoria",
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
    nome_departamento: nomeDepartamento,
    nome_categoria: nomeCategoria,
    origem,
  };

  if ((window as any).dataLayer) {
    (window as any).dataLayer.push(event);
  }
};

import { useUI } from "@faststore/ui";
import FilterSkeleton from "src/components/skeletons/FilterSkeleton";
import ProductGridSkeleton from "src/components/skeletons/ProductGridSkeleton";
import Filter from "src/customizations/src/components/FilterCustom/Filter";
import Sort from "src/customizations/src/components/general/Header/search/Sort";

import { isPLP } from "@faststore/core";
import { ProductCardProps } from "src/components/product/ProductCard";
import { FilterSliderProps } from "src/components/search/Filter/FilterSlider";
import { SortProps } from "src/components/search/Sort/Sort";
import { useOverrideComponents } from "src/sdk/overrides/OverrideContext";
import {
  PLPContext,
  SearchPageContext,
  usePage,
} from "src/sdk/overrides/PageProvider";
import { useProductsPrefetch } from "src/sdk/product/useProductsPrefetch";
import { useDelayedFacets } from "src/sdk/search/useDelayedFacets";
import { useEffect, useState } from "react";
import { useDelayedPagination } from "src/sdk/search/useDelayedPagination";
import CustomBreadcrumb from "../../CustomBreadcrumb/CustomBreadcrumb";

export const mockProducts = [
  {
    slug: "conjunto-mix-de-banhos-foscos-turn-mix",
    name: "Conjunto Mix de Banhos Foscos Turn Mix",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179408/CJ01010139MBSF R-109,00.jpg?v=638924200255130000",
    ref: "CJ01010139MBSF",
  },
  {
    slug: "conjunto-dourado-com-coracoes-foscos-golden-heart",
    name: "Conjunto Dourado Com Coracoes Foscos Golden Heart",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179410/CJ01010140DOFO R-89,00.jpg?v=638924202221300000",
    ref: "CJ01010140DOFO",
  },
  {
    slug: "anel-largo-dourado-com-superficie-organica-fosca-wave-matte",
    name: "Anel Largo Wave Matte",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179414/Anel Largo Dourado com Superficie Organica Fosca AN03050571DF.jpg?v=638924206888030000",
    ref: "AN03050571DF17",
  },
  {
    slug: "brinco-aros-",
    name: "Brinco Aros",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/172615/brinco-aros-BR01040325MBSL.jpg?v=638400525754670000",
    ref: "BR01040325MBSL",
  },
  {
    slug: "brincos-organicos-em-dourado-ou-prateado-soft-curve-m",
    name: "Brincos Soft Curve M",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179444/Brincos Organicos em Dourado ou Prateado BR01040580DOFO.jpg?v=638924214502000000",
    ref: "BR01040580DOFO",
  },
  {
    slug: "colar-soft-curve",
    name: "Colar Soft Curve",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/177250/colar-soft-curve-CO01011326DOFO.jpg.jpg?v=638762649737830000",
    ref: "CO01011326DOFO",
  },
  {
    slug: "brinco-no-slim",
    name: "Brinco Nó Slim",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/176886/brinco-no-slim-BR01040566DOLS.jpg?v=638739364628570000",
    ref: "BR01040566DOLS",
  },
  {
    slug: "colar-longo-no-slim",
    name: "Colar Longo Nó Slim",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/176887/colar-longo-no-slim-CO08010018DOLS.jpg?v=638739366344730000",
    ref: "CO08010018DOLS",
  },
  {
    slug: "conjunto-dourado-e-prateado-polido-infinity-blend",
    name: "Conjunto Infinity Blend",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179456/Conjunto Dourado e Prateado Polido CJ01010152MBLS R-99,00.jpg?v=638924218159900000",
    ref: "CJ01010152MBLS",
  },
  {
    slug: "colar-de-courino-com-pingente-organico-velvet-drop",
    name: "Colar Velvet Drop",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179458/Colar de Courino com Pingente Organico CO01020608DOFO.jpg?v=638924220394870000",
    ref: "CO01020608DOFO",
  },
  {
    slug: "brinco-dourado-fosco-design-organico-velvet-drop",
    name: "Brinco Velvet Drop",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179460/Brinco Dourado Fosco Design Organico BR01040643DOFO.jpg?v=638924224183500000",
    ref: "BR01040643DOFO",
  },
  {
    slug: "anel-dourado-fosco-design-organico-velvet-drop",
    name: "Anel Velvet Drop",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179462/Anel Dourado Fosco Design Organico AN03050601DF.jpg?v=638924225563100000",
    ref: "AN03050601DF17",
  },
  {
    slug: "colar-dourado-e-prateado-elementos-organicos-bold-shape",
    name: "Colar Bold Shape",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179470/Colar Dourado e Prateado Elementos Organicos CO01011362MBLS.jpg?v=638924227918830000",
    ref: "CO01011362MBLS",
  },
  {
    slug: "brinco-prateado-polido-design-organico-bold-shape-long",
    name: "Brinco Bold Shape Long",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179472/Brinco Prateado Polido Design Organico BR01040637RHLS.jpg?v=638924228944800000",
    ref: "BR01040637RHLS",
  },
  {
    slug: "anel-prateado-polido-design-organico-bold-shape-long",
    name: "Anel Bold Shape Long",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179474/Anel Prateado Polido Design Organico AN03050595RH.jpg?v=638924231733930000",
    ref: "AN03050595RH18",
  },
  {
    slug: "bracelete-dourado-polido-design-contemporaneo-bold-link",
    name: "Bracelete Bold Link",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179478/Bracelete Dourado Polido Design Contemporaneo PU03030294DOLS.jpg?v=638924239452200000",
    ref: "PU03030294DOLS",
  },
  {
    slug: "bracelete-maxi-dourado-martelado-polido-reflecta-gold",
    name: "Bracelete Maxi Reflecta",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179480/Bracelete Maxi Dourado Martelado Polido PU03030295DOLS.jpg?v=638924244660370000",
    ref: "PU03030295DOLS",
  },
  {
    slug: "bracelete-dourado-martelado-polido-reflecta-gold",
    name: "Bracelete Reflecta",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179482/Bracelete Dourado Martelado Polido PU03030296DOLS.jpg?v=638924245212670000",
    ref: "PU03030296DOLS",
  },
  {
    slug: "colar-de-elos-organicos-dourado-polido-bold-link",
    name: "Colar de Elos Bold Link",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179484/Colar de Elos Organicos Dourado Polido CO01011363DOLS.jpg?v=638924248666930000",
    ref: "CO01011363DOLS",
  },
  {
    slug: "anel-dourado-polido-formato-organico-bold-link",
    name: "Anel Bold Link",
    image:
      "https://lbfsemijoias.vteximg.com.br/arquivos/ids/179486/Anel-Dourado-Polido-Formato-Organico-AN03050593DO.jpg?v=638924250960000000",
    ref: "AN03050593DO17",
  },
];

const MockProductsGrid = () => {
  return (
    <div className="ShelfUIGrid_containerGridAllProducts__nBdTQ shelf-grid">
      <div className="ShelfUIGrid_containerGridAllProductsContent__iYAEg">
        {mockProducts.map((product, idx) => (
          <div key={idx}>
            <div
              data-shelf--container="true"
              className="data-shelf--container--nothover"
            >
              <div
                data-shelf-img-container="true"
                style={{ aspectRatio: "1 / 1", position: "relative" }}
              >
                <a
                  data-shelf-product-all-links="true"
                  href={`/${product.slug}/p`}
                >
                  <div data-shelf-img-click-area="true">
                    <img
                      alt=""
                      data-shelf-img-nothover="true"
                      loading="lazy"
                      decoding="async"
                      width="300"
                      height="300"
                      src={product.image}
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        inset: "0px",
                        color: "transparent",
                      }}
                    />
                    <img
                      alt=""
                      data-shelf-img-hover="true"
                      loading="lazy"
                      decoding="async"
                      width="300"
                      height="300"
                      src={product.image}
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        inset: "0px",
                        color: "transparent",
                      }}
                    />
                  </div>
                </a>
              </div>
              <div data-shelf-infos="true">
                <p data-shelf-title="true">
                  <a href={`/${product.slug}/p`}>{product.name}</a>
                </p>
                <p data-shelf-subtitle="true">
                  <a href={`/${product.slug}/p`}>{product.ref}</a>
                </p>
              </div>
              <a href="/api/io/login" data-shelf-login-button="true">
                FAÇA LOGIN
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
import {
  ASC,
  DESC,
  FILTER_FUZZY,
  FILTER_OPERATOR,
  FULLTEXT_QUERY_KEY,
  MAP_CATEGORY_CHAR,
  MAP_CATEGORY_LVL1,
  MAP_CATEGORY_LVL2,
  MAP_CATEGORY_LVL3,
  PRODUCT_CLUSTER_IDS,
} from "./constants";
import { getFacetName } from "./getFacetName";
import { useCountDown } from "../../../hooks/useCountDown";
import CategoryPagination from "../../CategoryPagination/CategoryPagination";
import { CustomSort, CustomDropdown } from "../../general/Header/search/Sort";
import { useIsMobile } from "../../general/VipCollectionsShowcase/VipCollectionsShowcase";
import ProductGrid from "src/customizations/src/components/ui/ProductGrid";

const ProductGalleryPage = lazy(() => import("./ProductGalleryPage"));
const GalleryPageSkeleton = <ProductGridSkeleton loading />;

const FACETS_IGNORED = [
  MAP_CATEGORY_CHAR,
  PRODUCT_CLUSTER_IDS,
  FULLTEXT_QUERY_KEY,
  MAP_CATEGORY_LVL1,
  MAP_CATEGORY_LVL2,
  MAP_CATEGORY_LVL3,
  ASC,
  DESC,
  FILTER_OPERATOR,
  FILTER_FUZZY,
];

export interface ProductGalleryProps {
  title?: string;
  searchTerm?: string;
  totalCount?: number;
  searchTermLabel?: string;
  totalCountLabel?: string;
  filter: {
    title?: string;
    mobileOnly?: {
      filterButton?: {
        label?: string;
        icon?: {
          icon: string;
          alt: string;
        };
      };
      clearButtonLabel: FilterSliderProps["clearButtonLabel"];
      applyButtonLabel: FilterSliderProps["applyButtonLabel"];
    };
  };
  previousPageButton?: {
    label?: string;
    icon?: {
      icon: string;
      alt: string;
    };
  };
  itemsPerPage?: number;
  loadMorePageButton?: {
    label?: string;
  };
  sortBySelector?: SortProps;
  productCard?: Pick<ProductCardProps, "showDiscountBadge" | "bordered">;
  countdownTextCategory?: {
    textOne?: string;
    textTwo?: string;
  };
}

function ProductGallery({
  title,
  searchTerm,
  totalCount,
  totalCountLabel,
  filter,
  sortBySelector,
  productCard,
  countdownTextCategory,
}: ProductGalleryProps) {
  const isMobile = useIsMobile(1024);
  const [isJSEnabled, setIsJSEnabled] = useState(false);

  useEffect(() => {
    setIsJSEnabled(true);
  }, []);

  const {
    FilterButtonSkeleton,
    FilterIcon,
    MobileFilterButton,
    ResultsCountSkeleton,
    SortSkeleton,
  } = useOverrideComponents<"ProductGallery">();
  const { resultMasterDataCountdowns } = useCountDown();
  const { openFilter } = useUI();
  const { pages, itemsPerPage, setState, state } = useSearch();
  const context = usePage<SearchPageContext | PLPContext>();

  const fallback = [{ item: "/", name: title, position: 1 }];

  const breadcrumbList = isPLP(context)
    ? context?.data?.collection?.breadcrumbList?.itemListElement
    : fallback;

  const data = context?.data;

  const facets = useDelayedFacets(data) ?? [];
  const { next, prev } = useDelayedPagination(totalCount);

  useProductsPrefetch(prev ? prev.cursor : null);
  useProductsPrefetch(next ? next.cursor : null);

  const hasFacetsLoaded = Boolean(data?.search?.facets);
  const hasProductsLoaded = Boolean(data?.search?.products);

  const isSearch = [
    {
      item: "/",
      name: searchTerm,
      position: 1,
    },
  ];

  const filteredFacets = state.selectedFacets.filter((facet) =>
    facetWillBeIgnored(facet.key)
  );

  useEffect(() => {
    const isProductListingPage = isPLP(context);
    const originalTitle = document.title;

    const hasSpecificTitle =
      originalTitle &&
      originalTitle !== "FastStore" &&
      originalTitle !== "Loading..." &&
      !originalTitle.includes("undefined") &&
      originalTitle.trim() !== "";

    if (!hasSpecificTitle) {
      if (isProductListingPage) {
        // Se tiver title usa ele, se não, cria um default
        document.title =
          title && title.trim() !== "" ? title : "Coleções LBF Semijoias";
      } else if (searchTerm) {
        document.title = `${searchTerm} - Busca | LBF Semijoias`;
      }
    }

    // Cleanup: restaura o title original quando o componente for desmontado
    return () => {
      if (!hasSpecificTitle) {
        document.title = originalTitle;
      }
    };
  }, [title, searchTerm, context]);

  // Tracking de departamento/categoria
  useEffect(() => {
    const isProductListingPage = isPLP(context);

    if (isProductListingPage && title) {
      const breadcrumbData =
        context?.data?.collection?.breadcrumbList?.itemListElement;

      if (breadcrumbData && breadcrumbData.length > 0) {
        const department = breadcrumbData[0]?.name;
        const category = breadcrumbData[1]?.name;

        if (department && category) {
          trackAcessouCategoria(department, category);
        } else if (department) {
          trackAcessouDepartamento(department);
        }
      }
    }
  }, [title, context]);

  function facetWillBeIgnored(term: string) {
    return !FACETS_IGNORED.includes(term);
  }

  const handleClearFilter = useCallback(() => {
    setState({
      ...state,
      selectedFacets: [],
    });
  }, []);

  const shouldShowClearFilter = filteredFacets.some(
    (facet) => facet.key !== "price" && facet.key !== "productclusterids"
  );

  useEffect(() => {
    const hideProductClusterAccordion = () => {
      try {
        const accordionDivs = document.querySelectorAll(
          'div[data-testid="mobile-fs-filter-accordion"]'
        );

        accordionDivs.forEach((div) => {
          const htmlDiv = div as HTMLElement;
          const spans = htmlDiv.querySelectorAll("span");
          const hasProductCluster = Array.from(spans).some((span) => {
            return (
              span.textContent &&
              (span.textContent.includes("productCluster") ||
                span.textContent.includes("productClusterNames"))
            );
          });

          if (hasProductCluster) {
            htmlDiv.style.display = "none";
          }
        });
      } catch (error) {
        console.error("Erro ao esconder accordion com productCluster:", error);
      }
    };

    // Roda inicialmente
    hideProductClusterAccordion();

    // Observa mudanças no DOM
    const observer = new MutationObserver(() => {
      hideProductClusterAccordion();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section data-testid="product-gallery" data-fs-product-listing>
      <CustomBreadcrumb
        showHomeLink={true}
        breadcrumbList={searchTerm ? isSearch : breadcrumbList}
      />
      <h1 data-fs-product-listing-title-page>
        {breadcrumbList?.[breadcrumbList.length - 1]?.name}
      </h1>
      <div data-fs-product-listing-filters>
        <FilterSkeleton loading={!hasFacetsLoaded}>
          {hasFacetsLoaded && facets?.length > 0 && (
            <Filter facets={facets} filter={filter} />
          )}
        </FilterSkeleton>

        {!isMobile && (
          <SortSkeleton.Component
            data-fs-product-listing-sort-skeleton
            size={{ width: "auto", height: "1.5rem" }}
            {...SortSkeleton.props}
            // Dynamic props shouldn't be overridable
            // This decision can be reviewed later if needed
            loading={!hasProductsLoaded}
          >
            <CustomDropdown
              label=""
              variant="custom"
              showLabel={false}
              placeholder="Ordenar por"
            />
          </SortSkeleton.Component>
        )}
      </div>
      {/* <div data-fs-product-listing-selected-filters>
        {filteredFacets.map((facet) => {
          if (facet.key !== "price" && facet.key !== "productclusterids") {
            return (
              <button
                onClick={() => {
                  setState({
                    ...state,
                    selectedFacets: state.selectedFacets.filter(
                      (selectedFacet) => {
                        const isSelectedFacetToRemove =
                          selectedFacet.key === facet.key &&
                          selectedFacet.value === facet.value;

                        return !isSelectedFacetToRemove;
                      }
                    ),
                  });
                }}
              >
                {getFacetName(facet.value, facets)}
              </button>
            );
          }
          return <></>;
        })}
        {shouldShowClearFilter && (
          <button
            onClick={handleClearFilter}
            data-fs-product-listing-filters-clear
          >
            Limpar Filtros
          </button>
        )}
      </div> */}
      <div data-fs-content="product-gallery">
        <div data-fs-product-count-and-sort-row>
          <div data-fs-product-listing-results-count data-count={totalCount}>
            <ResultsCountSkeleton.Component
              data-fs-product-listing-results-count-skeleton
              size={{ width: "100%", height: "1.5rem" }}
              {...ResultsCountSkeleton.props}
              // Dynamic props shouldn't be overridable
              // This decision can be reviewed later if needed
              loading={!hasProductsLoaded}
            >
              <h2 data-testid="total-product-count">
                {totalCount} {totalCountLabel}
              </h2>
            </ResultsCountSkeleton.Component>
          </div>

          <div data-fs-product-listing-sort>
            {isMobile && (
              <SortSkeleton.Component
                data-fs-product-listing-sort-skeleton
                size={{ width: "auto", height: "1.5rem" }}
                {...SortSkeleton.props}
                // Dynamic props shouldn't be overridable
                // This decision can be reviewed later if needed
                loading={!hasProductsLoaded}
              >
                <CustomDropdown
                  label=""
                  variant="custom"
                  showLabel={false}
                  placeholder="Ordenar"
                />
              </SortSkeleton.Component>
            )}
            <FilterButtonSkeleton.Component
              data-fs-product-listing-filter-button-skeleton
              size={{ width: "6rem", height: "1.5rem" }}
              {...FilterButtonSkeleton.props}
              // Dynamic props shouldn't be overridable
              // This decision can be reviewed later if needed
              loading={!hasFacetsLoaded}
            >
              {hasFacetsLoaded && facets?.length > 0 && (
                <MobileFilterButton.Component
                  variant="tertiary"
                  data-testid="open-filter-button"
                  icon={
                    <FilterIcon.Component
                      width={16}
                      height={16}
                      {...FilterIcon.props}
                      name={
                        filter?.mobileOnly?.filterButton?.icon?.icon ??
                        FilterIcon.props.name
                      }
                      aria-label={
                        filter?.mobileOnly?.filterButton?.icon?.alt ??
                        FilterIcon.props["aria-label"]
                      }
                    />
                  }
                  iconPosition="left"
                  {...MobileFilterButton.props}
                  // Dynamic props shouldn't be overridable
                  // This decision can be reviewed later if needed
                  onClick={openFilter}
                >
                  {filter?.mobileOnly?.filterButton?.label}
                </MobileFilterButton.Component>
              )}
            </FilterButtonSkeleton.Component>
          </div>
        </div>




        <div data-fs-product-listing-results>
          {!isJSEnabled && (
            <div id="seo-products-fallback">
              <MockProductsGrid />
            </div>
          )}

          {isJSEnabled && (
            <div id="dynamic-products-grid">
              {hasProductsLoaded && pages.length > 0 ? (
                <Suspense fallback={GalleryPageSkeleton}>
                  {pages.map((page) => (
                    <ProductGalleryPage
                      key={`gallery-page-${page}`}
                      page={page}
                      title={title || ""}
                      productCard={productCard}
                      itemsPerPage={itemsPerPage}
                      countdownTextCategory={countdownTextCategory}
                      resultMasterDataCountdowns={resultMasterDataCountdowns}
                    />
                  ))}
                </Suspense>
              ) : (
                GalleryPageSkeleton
              )}
            </div>
          )}

          <CategoryPagination totalCount={totalCount ?? 0} />

          <noscript>
            <style>
              {`
                #seo-products-fallback { display: block !important; }
                #dynamic-products-grid { display: none !important; }
                [data-fs-product-listing-filters] { display: none !important; }
                [data-fs-product-count-and-sort-row] { display: none !important; }
              `}
            </style>
          </noscript>
        </div>
      </div>
    </section>
  );
}

export default ProductGallery;
