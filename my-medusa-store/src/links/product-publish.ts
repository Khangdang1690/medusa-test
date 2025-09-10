import ProductModule from "@medusajs/medusa/product"
import PublishModule from "../modules/publish"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
  {
    linkable: ProductModule.linkable.product,
  },
  PublishModule.linkable.publish
)


