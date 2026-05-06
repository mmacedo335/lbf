import { gql } from "graphql-tag";

export const fragment = gql(`
  fragment ClientManyProducts on Query {
    search(
      first: $first
      after: $after
      sort: $sort
      term: $term
      selectedFacets: $selectedFacets
       sponsoredCount: $sponsoredCount 
    ) {
      products {
        edges {
          node {
            id: productID
            slug
            productLink
            additionalProperty { name value }
            image { url alternateName }
            isVariantOf {
              name
              productGroupID
              skuVariants {
                availableVariations
                activeVariations
                slugsMap
              }
            }
            offers {
              lowPrice
              offers {
                availability
                price
                listPrice
                seller { identifier }
              }
            }
            collections { id name highlight }
            availableInstallments {
              installmentPaymentSystemName
              installmentValue
              installmentInterest
              installmentNumber
            }
          }
        }
      }
    }
  }
`);
