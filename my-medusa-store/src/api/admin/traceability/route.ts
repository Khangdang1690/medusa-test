import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import TraceabilityModuleService from "../../../modules/traceability/service"
import { TRACEABILITY_MODULE } from "../../../modules/traceability"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")
  const { data, metadata: { count, take, skip } = {} } = await query.graph({
    entity: "traceability",
    ...req.queryConfig,
  })
  res.json({ traceability: data, count, limit: take, offset: skip })
}

export const POST = async (
  req: MedusaRequest<any>,
  res: MedusaResponse
) => {
  const service: TraceabilityModuleService = req.scope.resolve(TRACEABILITY_MODULE)
  const body = req.validatedBody as any
  let result
  if (body?.id) {
    result = await (service as any).updateTraceabilities(body.id, body)
  } else {
    result = await (service as any).createTraceabilities(body)
  }
  const item = Array.isArray(result) ? result[0] : result
  res.json({ traceability: item })
}


