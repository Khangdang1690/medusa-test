import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { INGREDIENT_MODULE } from "../../../modules/ingredient"
import IngredientModuleService from "../../../modules/ingredient/service"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")

  const {
    data: ingredients,
    metadata: { count, take, skip } = {},
  } = await query.graph({
    entity: "ingredient",
    ...req.queryConfig,
  })

  res.json({
    ingredients,
    count,
    limit: take,
    offset: skip,
  })
}

export const POST = async (
  req: MedusaRequest<Record<string, string[]>>,
  res: MedusaResponse
) => {
  const service: IngredientModuleService = req.scope.resolve(INGREDIENT_MODULE)
  const body = req.validatedBody as Record<string, string[]>
  const created = await service.createIngredients({ values_i18n: body })
  const ingredient = Array.isArray(created) ? created[0] : created
  res.json({ ingredient })
}


