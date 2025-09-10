import ProductModule from "@medusajs/medusa/product"
import TradeModule from "../modules/trade"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
  {
    linkable: ProductModule.linkable.product,
  },
  TradeModule.linkable.trade
)


