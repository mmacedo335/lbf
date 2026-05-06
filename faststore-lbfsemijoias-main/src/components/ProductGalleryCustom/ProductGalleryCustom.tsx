import type { EmptyGalleryProps } from "./EmptyGallery";

import styles from "./section.module.scss";

import {
  PLPContext,
  SearchPageContext,
  isPLP,
  isSearchPage,
  usePage,
} from "@faststore/core";
import { useEffect, useMemo } from "react";
import Section from "src/components/sections/Section";
import { ProductGalleryProps } from "src/components/ui/ProductGallery/ProductGallery";
import { getOverridableSection } from "src/sdk/overrides/getOverriddenSection";
import { useOverrideComponents } from "src/sdk/overrides/OverrideContext";
import ProductGallery from "../ui/ProductGallery";
import { ProductGalleryDefaultComponents } from "./DefaultComponents";

export interface ProductGallerySectionProps {
  searchTermLabel?: ProductGalleryProps["searchTermLabel"];
  totalCountLabel?: ProductGalleryProps["totalCountLabel"];
  filter: ProductGalleryProps["filter"];
  previousPageButton?: ProductGalleryProps["previousPageButton"];
  itemsPerPage?: ProductGalleryProps["itemsPerPage"];
  loadMorePageButton?: ProductGalleryProps["loadMorePageButton"];
  sortBySelector?: ProductGalleryProps["sortBySelector"];
  productCard?: ProductGalleryProps["productCard"];
  emptyGallery?: EmptyGalleryProps;
  countdownTextCategory?: {
    textOne?: string;
    textTwo?: string;
  };
  titleSeo?: string;
}

function ProductGallerySection({
  emptyGallery,
  countdownTextCategory,
  titleSeo,
  ...otherProps
}: ProductGallerySectionProps) {
  const { __experimentalEmptyGallery: EmptyGallery } =
    useOverrideComponents<"ProductGallery">();

  const context = usePage<SearchPageContext | PLPContext>();

  const { title, searchTerm } = useMemo(() => {
    if (isSearchPage(context)) {
      const searchContext = context as SearchPageContext;
      return {
        title: searchContext.data?.title,
        searchTerm: searchContext.data?.searchTerm,
      };
    }
    
    if (isPLP(context)) {
      const plpContext = context as PLPContext;
      return {
        title: plpContext.data?.collection?.seo?.title,
        searchTerm: '',
      };
    }
    
    return { title: undefined, searchTerm: undefined };
  }, [context]);

  const totalCount = context?.data?.search?.products?.pageInfo?.totalCount ?? 0;

  if (context?.data?.search?.products && totalCount === 0) {
    return (
      <Section className={`${styles.section} section-product-gallery`}>
        <section data-testid="product-gallery" data-fs-product-listing>
          <EmptyGallery.Component {...emptyGallery} term={searchTerm} />
        </section>
      </Section>
    );
  }

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const hideProductClusterAccordion = () => {
      const accordionDivs = document.querySelectorAll<HTMLElement>(
        'div[data-testid="mobile-fs-filter-accordion"]'
      );

      accordionDivs.forEach((div) => {
        // Use textContent check directly on parent to avoid nested loop
        const textContent = div.textContent || '';
        if (textContent.includes('productCluster') || textContent.includes('productClusterNames')) {
          div.style.display = 'none';
        }
      });
    };

    // Run initially after a small delay to ensure DOM is ready
    timeoutId = setTimeout(hideProductClusterAccordion, 100);

    // Debounced observer to reduce performance impact
    const observer = new MutationObserver(() => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(hideProductClusterAccordion, 150);
    });

    // Only observe the main content area if possible, not entire body
    const targetNode = document.querySelector('[data-fs-product-listing]') || document.body;
    observer.observe(targetNode, {
      childList: true,
      subtree: true,
    });

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  return (
    <Section
      className={`${styles.section} section-product-gallery layout__section`}
    >

      <ProductGallery
        title={title}
        searchTerm={searchTerm}
        totalCount={totalCount}
        countdownTextCategory={countdownTextCategory}
        {...otherProps}
      />
    </Section>
  );
}

ProductGallerySection.displayName = "ProductGallery";
const MarkedProductGallery = ProductGallerySection;

const OverridableProductGallery = getOverridableSection<any>("ProductGallery", MarkedProductGallery, ProductGalleryDefaultComponents);

export default OverridableProductGallery;
