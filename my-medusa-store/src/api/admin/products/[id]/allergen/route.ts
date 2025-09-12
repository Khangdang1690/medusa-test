import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import { ALLERGEN_MODULE } from "../../../../../modules/allergen"

export const POST = async (
  req: MedusaRequest<{ allergen_id?: string; lang?: string; values?: string[]; values_i18n?: Record<string, string[]> }>,
  res: MedusaResponse
) => {
  const link = req.scope.resolve("link")
  const query = req.scope.resolve("query")
  const allergenService = req.scope.resolve(ALLERGEN_MODULE)
  const { id } = req.params as { id: string }
  const { allergen_id, lang, values = [], values_i18n } = req.validatedBody

  // Find existing linked allergen
  const { data: products } = await query.graph({
    entity: "product",
    filters: { id },
    fields: ["id", "allergen.id"],
  })
  const currentAllergenId = (products?.[0] as any)?.allergen?.id as string | undefined

  // Dismiss existing link if present
  if (currentAllergenId) {
    await link.dismiss({
      [Modules.PRODUCT]: { product_id: id },
      [ALLERGEN_MODULE]: { allergen_id: currentAllergenId },
    })
  }

  let newAllergenId = allergen_id

  // If lang+values provided, upsert by language list
  if (!newAllergenId && lang && Array.isArray(values)) {
    const map = { [lang]: values }
    const created = await (allergenService as any).createAllergens({ values_i18n: map })
    const createdOne = Array.isArray(created) ? created[0] : created
    newAllergenId = createdOne?.id
  }

  // If full values_i18n map provided, upsert
  if (!newAllergenId && values_i18n && Object.keys(values_i18n).length) {
    const created = await (allergenService as any).createAllergens({ values_i18n })
    const createdOne = Array.isArray(created) ? created[0] : created
    newAllergenId = createdOne?.id
  }

  // Create new link if provided
  if (newAllergenId) {
    await link.create({
      [Modules.PRODUCT]: { product_id: id },
      [ALLERGEN_MODULE]: { allergen_id: newAllergenId },
    })
  }

  res.json({ ok: true, product_id: id, allergen_id: newAllergenId || null })
}


