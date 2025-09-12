import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import PackagingModuleService from "../../../modules/packaging/service"
import { PACKAGING_MODULE } from "../../../modules/packaging"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")

  const {
    data: packaging,
    metadata: { count, take, skip } = {},
  } = await query.graph({
    entity: "packaging",
    ...req.queryConfig,
  })

  res.json({
    packaging,
    count,
    limit: take,
    offset: skip,
  })
}

export const POST = async (
  req: MedusaRequest<any>,
  res: MedusaResponse
) => {
  const service: PackagingModuleService = req.scope.resolve(PACKAGING_MODULE)
  const body = req.validatedBody as any

  let result
  if (body?.id) {
    result = await (service as any).updatePackagings(body.id, body)
  } else {
    result = await (service as any).createPackagings(body)
  }

  const item = Array.isArray(result) ? result[0] : result
  res.json({ packaging: item })
}


