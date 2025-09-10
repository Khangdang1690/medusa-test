import ProductModule from "@medusajs/medusa/product"
import PackagingModule from "../modules/packaging"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
  {
    linkable: ProductModule.linkable.product,
  },
  PackagingModule.linkable.packaging
)


