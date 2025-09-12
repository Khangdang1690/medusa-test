import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import { INGREDIENT_MODULE } from "../../../../../modules/ingredient"

export const POST = async (
  req: MedusaRequest<{ ingredient_id?: string; lang?: string; values?: string[]; values_i18n?: Record<string, string[]> }>,
  res: MedusaResponse
) => {
  const link = req.scope.resolve("link")
  const query = req.scope.resolve("query")
  const ingredientService = req.scope.resolve(INGREDIENT_MODULE)
  const { id } = req.params as { id: string }
  const body = (req as any).validatedBody ?? (req as any).body ?? {}
  const { ingredient_id, lang, values = [], values_i18n } = body as any

  const { data: products } = await query.graph({
    entity: "product",
    filters: { id },
    fields: ["id", "ingredient.id"],
  })
  const currentId = (products?.[0] as any)?.ingredient?.id as string | undefined

  if (currentId) {
    await link.dismiss({
      [Modules.PRODUCT]: { product_id: id },
      [INGREDIENT_MODULE]: { ingredient_id: currentId },
    })
  }

  let newId = ingredient_id as string | undefined
  if (!newId && lang && Array.isArray(values)) {
    const created = await (ingredientService as any).createIngredients({ values_i18n: { [lang]: values } })
    const one = Array.isArray(created) ? created[0] : created
    newId = one?.id
  }
  if (!newId && values_i18n && Object.keys(values_i18n).length) {
    const created = await (ingredientService as any).createIngredients({ values_i18n })
    const one = Array.isArray(created) ? created[0] : created
    newId = one?.id
  }

  if (newId) {
    await link.create({
      [Modules.PRODUCT]: { product_id: id },
      [INGREDIENT_MODULE]: { ingredient_id: newId },
    })
  }

  res.json({ ok: true, product_id: id, ingredient_id: newId || null })
}


