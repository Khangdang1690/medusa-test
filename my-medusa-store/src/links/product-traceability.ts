import ProductModule from "@medusajs/medusa/product"
import TraceabilityModule from "../modules/traceability"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
  {
    linkable: ProductModule.linkable.product,
  },
  TraceabilityModule.linkable.traceability
)


