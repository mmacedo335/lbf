import { gql } from "@generated/gql";

export const fragment = gql(`
  fragment ServerProduct on Query {
    product(locator: $locator) {
      id: productID
      isVariantOf {
        additionalProperty {
          propertyID
          name
          value
          valueReference
        }
      }
      availableInstallments {
        installmentPaymentSystemName
        installmentValue
        installmentInterest
        installmentNumber
      }
        flagHighLights {
          id
          name
        }
        productLink
        productVideos
        metaDescription
        discountHighlights {
          name
        }
        collections {
              id
              name
              highlight
            }
    }
  }
`);
