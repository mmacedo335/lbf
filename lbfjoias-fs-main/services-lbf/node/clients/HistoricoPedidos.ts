import type { InstanceOptions, IOContext } from '@vtex/api'
import { ExternalClient } from '@vtex/api'

export default class UnicoClient extends ExternalClient {
  constructor(context: IOContext, options?: InstanceOptions) {
    super(
      `https://lbfsemijoias.vtexcommercestable.com.br/api/oms/pvt/`,
      context,
      {
        ...options,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-VTEX-API-AppKey': `vtexappkey-lbfsemijoias-JRILLS`,
          'X-VTEX-API-AppToken':
            'FOLGTHTTMGPWUZPSRQNSVCKVYZBIPFGQALEECPRPKUVEZXEYKZOWBKMUPQGFAENXLZKOBAWAWCOHECBGFVXLWCNKTPEAYSLHXEWRSXQHBYSLCKKGIHDYSQZIIDNRCDFX',
        },
      }
    )
  }

  public async OrdersConsult(data: { email: string }): Promise<any> {
    try {
      const { email } = data
      const url = `orders?q=${email}`
      const response = await this.http.get(url)
      return response
    } catch (_) {
      throw new Error('Falha ao consultar pedidos no OMS')
    }
  }
}
