import ProductModule from "@medusajs/medusa/product"
import StockModule from "../modules/stock"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
  {
    linkable: ProductModule.linkable.product,
  },
  StockModule.linkable.stock
)


