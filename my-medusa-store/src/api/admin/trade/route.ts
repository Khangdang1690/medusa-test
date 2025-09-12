import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import TradeModuleService from "../../../modules/trade/service"
import { TRADE_MODULE } from "../../../modules/trade"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")
  const { data, metadata: { count, take, skip } = {} } = await query.graph({
    entity: "trade",
    ...req.queryConfig,
  })
  res.json({ trade: data, count, limit: take, offset: skip })
}

export const POST = async (
  req: MedusaRequest<any>,
  res: MedusaResponse
) => {
  const service: TradeModuleService = req.scope.resolve(TRADE_MODULE)
  const body = req.validatedBody as any
  let result
  if (body?.id) {
    result = await (service as any).updateTrades(body.id, body)
  } else {
    result = await (service as any).createTrades(body)
  }
  const item = Array.isArray(result) ? result[0] : result
  res.json({ trade: item })
}


