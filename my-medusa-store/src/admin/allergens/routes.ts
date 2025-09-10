import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { z } from "zod"
import { PostAdminCreateAllergen } from "./validators"
import { normalizeLocale, getI18nArray } from "../../utils/i18n"
import { ALLERGEN_MODULE } from "../../modules/allergen"
import AllergenModuleService from "../../modules/allergen/service"

type PostAdminCreateAllergenType = z.infer<typeof PostAdminCreateAllergen>

export const POST = async (
  req: MedusaRequest<PostAdminCreateAllergenType>,
  res: MedusaResponse
) => {
  const service: AllergenModuleService = req.scope.resolve(ALLERGEN_MODULE)
  const body = req.validatedBody as PostAdminCreateAllergenType
  const created = await service.createAllergens({
    values_i18n: body,
  })
  res.json({ allergen: created })
}

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const service: AllergenModuleService = req.scope.resolve(ALLERGEN_MODULE)
  const [data, count] = await service.listAndCountAllergens()

  const qLocale = (req.query?.locale as string) || ""
  const acceptLang = ((req.headers?.["accept-language"] as string) || "").split(",")[0]
  const locale = normalizeLocale(qLocale || acceptLang || "en-us")

  const allergens = (data as Array<Record<string, unknown>>).map((a) => ({
    ...a,
    values: getI18nArray(a["values_i18n"] as Record<string, string[]> | undefined, locale),
  }))

  res.json({ allergens, count })
}
