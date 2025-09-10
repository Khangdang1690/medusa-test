import { defineMiddlewares } from "@medusajs/framework/http"
import { z } from "zod"


export default defineMiddlewares({
  routes: [
    {
      matcher: "/admin/products",
      method: ["POST"],
      additionalDataValidator: {
        // one-to-one
        allergen_id: z.string().min(1),
        ingredient_id: z.string().min(1),
        claims_and_certification_id: z.string().min(1),
        packaging_id: z.string().min(1),
        publish_id: z.string().min(1),
        shipping_id: z.string().min(1),
        stock_id: z.string().min(1),
        traceability_id: z.string().min(1),
        trade_id: z.string().min(1),
      },
    },
  ],
})