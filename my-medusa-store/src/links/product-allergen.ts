import ProductModule from "@medusajs/medusa/product"
import AllergenModule from "../modules/allergen"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
  {
    linkable: ProductModule.linkable.product,
  },
  AllergenModule.linkable.allergen
)


