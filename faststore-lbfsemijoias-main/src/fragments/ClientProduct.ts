import { gql } from "@generated/gql";

export const fragment = gql(`
  fragment ClientProduct on Query {
    product(locator: $locator) {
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
        
    }
  }
`);
