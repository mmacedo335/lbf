import { json } from 'co-body'
import type { ServiceContext } from '@vtex/api'

import UnicoClient from './clients/HistoricoPedidos'

export async function historicoPedidosHandler(ctx: ServiceContext) {
  const body = await json(ctx.req)

  const { email } = body
  if (!email) {
    ctx.status = 400
    ctx.body = { error: 'Todos os campos são obrigatórios' }

    return
  }

  try {
    const unicoClient = new UnicoClient(ctx.vtex)
    const response = await unicoClient.OrdersConsult({
      email,
    })

    ctx.status = 200
    ctx.body = response
  } catch (error) {
    ctx.status = 500
    ctx.body = { error: 'Erro ao enviar os dados', details: error }
  }
}
