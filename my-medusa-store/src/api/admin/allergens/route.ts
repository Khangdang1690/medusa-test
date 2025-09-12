import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ALLERGEN_MODULE } from "../../../modules/allergen"
import AllergenModuleService from "../../../modules/allergen/service"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")

  const {
    data: allergens,
    metadata: { count, take, skip } = {},
  } = await query.graph({
    entity: "allergen",
    ...req.queryConfig,
  })

  res.json({
    allergens,
    count,
    limit: take,
    offset: skip,
  })
}

export const POST = async (
  req: MedusaRequest<Record<string, string[]>>,
  res: MedusaResponse
) => {
  const service: AllergenModuleService = req.scope.resolve(ALLERGEN_MODULE)
  const body = req.validatedBody as Record<string, string[]>
  const created = await service.createAllergens({ values_i18n: body })
  const allergen = Array.isArray(created) ? created[0] : created
  res.json({ allergen })
}


