import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import { PACKAGING_MODULE } from "../../../../../modules/packaging"

export const POST = async (
  req: MedusaRequest<any>,
  res: MedusaResponse
) => {
  const link = req.scope.resolve("link")
  const query = req.scope.resolve("query")
  const service = req.scope.resolve(PACKAGING_MODULE)
  const { id: productId } = req.params as { id: string }
  const body = (req as any).validatedBody ?? (req as any).body ?? {}

  const { data: products } = await query.graph({
    entity: "product",
    filters: { id: productId },
    fields: ["id", "packaging.id"],
  })
  const currentId = (products?.[0] as any)?.packaging?.id as string | undefined

  if (currentId) {
    await link.dismiss({
      [Modules.PRODUCT]: { product_id: productId },
      [PACKAGING_MODULE]: { packaging_id: currentId },
    })
  }

  let newId: string | undefined = body?.id
  if (!newId) {
    const upsert = body?.id
      ? await (service as any).updatePackagings(body.id, body)
      : await (service as any).createPackagings(body)
    const one = Array.isArray(upsert) ? upsert[0] : upsert
    newId = one?.id
  }

  if (newId) {
    await link.create({
      [Modules.PRODUCT]: { product_id: productId },
      [PACKAGING_MODULE]: { packaging_id: newId },
    })
  }

  res.json({ ok: true, product_id: productId, packaging_id: newId || null })
}


