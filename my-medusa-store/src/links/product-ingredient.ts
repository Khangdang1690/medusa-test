import ProductModule from "@medusajs/medusa/product"
import IngredientModule from "../modules/ingredient"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
  {
    linkable: ProductModule.linkable.product,
  },
  IngredientModule.linkable.ingredient
)


