import type { ServiceContext } from '@vtex/api'

import InventoryClient from './clients/Inventory'

export async function inventoryHandler(ctx: ServiceContext) {

  const { skuId } = ctx.vtex.route.params

  if (!skuId) {
    ctx.status = 400
    ctx.body = { error: 'skuId é obrigatório' }

    return
  }

  const skuIdString = Array.isArray(skuId) ? skuId[0] : skuId

  try {
    const inventoryClient = new InventoryClient(ctx.vtex)
    const response = await inventoryClient.getSkuInventory(skuIdString)

    ctx.status = 200
    ctx.body = response
  } catch (error) {
    ctx.status = 500
    ctx.body = { error: 'Erro ao consultar inventário', details: error }
  }
}
