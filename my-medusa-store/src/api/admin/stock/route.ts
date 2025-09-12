import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import StockModuleService from "../../../modules/stock/service"
import { STOCK_MODULE } from "../../../modules/stock"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")
  const { data: stock, metadata: { count, take, skip } = {} } = await query.graph({
    entity: "stock",
    ...req.queryConfig,
  })
  res.json({ stock, count, limit: take, offset: skip })
}

export const POST = async (
  req: MedusaRequest<any>,
  res: MedusaResponse
) => {
  const service: StockModuleService = req.scope.resolve(STOCK_MODULE)
  const body = req.validatedBody as any
  let result
  if (body?.id) {
    result = await (service as any).updateStocks(body.id, body)
  } else {
    result = await (service as any).createStocks(body)
  }
  const item = Array.isArray(result) ? result[0] : result
  res.json({ stock: item })
}


