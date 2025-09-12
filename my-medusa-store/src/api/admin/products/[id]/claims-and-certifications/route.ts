import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import { CLAIMS_CERTIFICATIONS_MODULE } from "../../../../../modules/claims-and-certifications"

export const POST = async (
  req: MedusaRequest<{ id?: string; lang?: string; values?: string[]; values_i18n?: Record<string, string[]> }>,
  res: MedusaResponse
) => {
  const link = req.scope.resolve("link")
  const query = req.scope.resolve("query")
  const service = req.scope.resolve(CLAIMS_CERTIFICATIONS_MODULE)
  const { id: productId } = req.params as { id: string }
  const body = (req as any).validatedBody ?? (req as any).body ?? {}
  const { id, lang, values = [], values_i18n } = body as any

  const { data: products } = await query.graph({
    entity: "product",
    filters: { id: productId },
    fields: ["id", "claims_and_certifications.id"],
  })
  const currentId = (products?.[0] as any)?.claims_and_certifications?.id as string | undefined

  if (currentId) {
    await link.dismiss({
      [Modules.PRODUCT]: { product_id: productId },
      [CLAIMS_CERTIFICATIONS_MODULE]: { claims_and_certifications_id: currentId },
    })
  }

  let newId = id as string | undefined
  if (!newId && lang && Array.isArray(values)) {
    const created = await (service as any).createClaimsAndCertifications({ values_i18n: { [lang]: values } })
    const one = Array.isArray(created) ? created[0] : created
    newId = one?.id
  }
  if (!newId && values_i18n && Object.keys(values_i18n).length) {
    const created = await (service as any).createClaimsAndCertifications({ values_i18n })
    const one = Array.isArray(created) ? created[0] : created
    newId = one?.id
  }

  if (newId) {
    await link.create({
      [Modules.PRODUCT]: { product_id: productId },
      [CLAIMS_CERTIFICATIONS_MODULE]: { claims_and_certifications_id: newId },
    })
  }

  res.json({ ok: true, product_id: productId, claims_and_certifications_id: newId || null })
}


