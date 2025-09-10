import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { z } from "zod"
import { PostAdminCreateIngredient } from "./validators"
import { normalizeLocale, getI18nArray } from "../../utils/i18n"
import { INGREDIENT_MODULE } from "../../modules/ingredient"
import IngredientModuleService from "../../modules/ingredient/service"

type PostAdminCreateIngredientType = z.infer<typeof PostAdminCreateIngredient>

export const POST = async (
  req: MedusaRequest<PostAdminCreateIngredientType>,
  res: MedusaResponse
) => {
  const service: IngredientModuleService = req.scope.resolve(INGREDIENT_MODULE)
  const body = req.validatedBody as PostAdminCreateIngredientType
  const created = await service.createIngredients({
    values_i18n: body,
  })
  res.json({ ingredient: created })
}

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const service: IngredientModuleService = req.scope.resolve(INGREDIENT_MODULE)
  const [data, count] = await service.listAndCountIngredients()

  const qLocale = (req.query?.locale as string) || ""
  const acceptLang = ((req.headers?.["accept-language"] as string) || "").split(",")[0]
  const locale = normalizeLocale(qLocale || acceptLang || "en-us")

  const ingredients = (data as Array<Record<string, unknown>>).map((i) => ({
    ...i,
    values: getI18nArray(i["values_i18n"] as Record<string, string[]> | undefined, locale),
  }))

  res.json({ ingredients, count })
}


