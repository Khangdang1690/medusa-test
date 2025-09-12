import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import { TRACEABILITY_MODULE } from "../../../../../modules/traceability"

export const POST = async (
  req: MedusaRequest<any>,
  res: MedusaResponse
) => {
  const link = req.scope.resolve("link")
  const query = req.scope.resolve("query")
  const service = req.scope.resolve(TRACEABILITY_MODULE)
  const { id: productId } = req.params as { id: string }
  const body = (req as any).validatedBody ?? (req as any).body ?? {}

  const { data: products } = await query.graph({
    entity: "product",
    filters: { id: productId },
    fields: ["id", "traceability.id"],
  })
  const currentId = (products?.[0] as any)?.traceability?.id as string | undefined

  if (currentId) {
    await link.dismiss({
      [Modules.PRODUCT]: { product_id: productId },
      [TRACEABILITY_MODULE]: { traceability_id: currentId },
    })
  }

  let newId: string | undefined = body?.id
  if (!newId) {
    const upsert = body?.id
      ? await (service as any).updateTraceabilities(body.id, body)
      : await (service as any).createTraceabilities(body)
    const one = Array.isArray(upsert) ? upsert[0] : upsert
    newId = one?.id
  }

  if (newId) {
    await link.create({
      [Modules.PRODUCT]: { product_id: productId },
      [TRACEABILITY_MODULE]: { traceability_id: newId },
    })
  }

  res.json({ ok: true, product_id: productId, traceability_id: newId || null })
}


