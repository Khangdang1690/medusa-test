import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import { BRAND_MODULE } from "../../../../../modules/brand"

export const POST = async (
  req: MedusaRequest<{ brand_id?: string }>,
  res: MedusaResponse
) => {
  const link = req.scope.resolve("link")
  const query = req.scope.resolve("query")
  const { id } = req.params as { id: string }
  const body = (req as any).validatedBody ?? (req as any).body ?? {}
  const brand_id: string | undefined = body.brand_id

  // Find existing linked brand
  const { data: products } = await query.graph({
    entity: "product",
    filters: { id },
    fields: ["id", "brand.id"],
  })
  const currentBrandId = (products?.[0] as any)?.brand?.id as string | undefined

  // Dismiss existing link if present
  if (currentBrandId) {
    await link.dismiss({
      [Modules.PRODUCT]: { product_id: id },
      [BRAND_MODULE]: { brand_id: currentBrandId },
    })
  }

  // Create new link if provided
  if (brand_id) {
    await link.create({
      [Modules.PRODUCT]: { product_id: id },
      [BRAND_MODULE]: { brand_id },
    })
  }

  res.json({ ok: true, product_id: id, brand_id: brand_id || null })
}


