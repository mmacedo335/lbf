import type { InstanceOptions, IOContext } from '@vtex/api'
import { ExternalClient } from '@vtex/api'

export default class InventoryClient extends ExternalClient {
  constructor(context: IOContext, options?: InstanceOptions) {
    super(
      `https://lbfsemijoias.vtexcommercestable.com.br/api/logistics/pvt/inventory/skus/`,
      context,
      options
    )
  }

  public async getSkuInventory(skuId: string): Promise<any> {
    try {
      const url = `${skuId}`

      const response = await this.http.get(url, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-VTEX-API-AppKey': `vtexappkey-lbfsemijoias-JRILLS`,
          'X-VTEX-API-AppToken':
            'FOLGTHTTMGPWUZPSRQNSVCKVYZBIPFGQALEECPRPKUVEZXEYKZOWBKMUPQGFAENXLZKOBAWAWCOHECBGFVXLWCNKTPEAYSLHXEWRSXQHBYSLCKKGIHDYSQZIIDNRCDFX',
        },
      })

      return response
    } catch (error) {
      throw new Error('Falha ao consultar inventário do SKU')
    }
  }
}
