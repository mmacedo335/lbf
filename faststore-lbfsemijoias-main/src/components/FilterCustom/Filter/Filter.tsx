import { useUI } from '@faststore/ui'
import type { Filter_FacetsFragment } from '@generated/graphql'
import { Suspense } from 'react'

import { gql } from '@generated'
import { ProductGalleryProps } from 'src/customizations/src/components/ui/ProductGallery/ProductGallery'
// import { useOverrideComponents } from 'src/sdk/overrides/OverrideContext'
import { useFilter } from 'src/sdk/search/useFilter'
import {default as FilterDesktop} from './FilterDesktop'
import {default as FilterSlider} from './FilterSlider'

interface Props {
  /**
   * CMS defined data to be used in filter component.
   */
  filter: ProductGalleryProps['filter']
  /**
   * The array that represents the details of every facet.
   */
  facets: Filter_FacetsFragment[]
  /**
   * ID to find this component in testing tools (e.g.: cypress,
   * testing-library, and jest).
   */
  testId?: string
}

function Filter({
  facets: allFacets,
  testId = 'fs-filter',
  filter: filterCmsData,
}: Props) {
  const cleanAllFacets = allFacets.filter(item => !!item);
  const filter = useFilter(cleanAllFacets)
  const { filter: displayFilter } = useUI()

  return (
    <>
      <div className="hidden-mobile">
        <FilterDesktop
          {...filter}
          testId={testId}
          title={filterCmsData?.title}
        />
      </div>

      {displayFilter && (
        <Suspense fallback={null}>
          <FilterSlider
            {...filter}
            testId={testId}
            title={filterCmsData?.title}
            clearButtonLabel={filterCmsData?.mobileOnly?.clearButtonLabel}
            applyButtonLabel={filterCmsData?.mobileOnly?.applyButtonLabel}
          />
        </Suspense>
      )}
    </>
  )
}

export const fragment = gql(` 
  fragment Filter_facets on StoreFacet {
    ... on StoreFacetRange {
      key
      label

      min {
        selected
        absolute
      }

      max {
        selected
        absolute
      }

      __typename
    }
    ... on StoreFacetBoolean {
      key
      label
      values {
        label
        value
        selected
        quantity
      }

      __typename
    }
  }
`)

export default Filter
