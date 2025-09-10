import ProductModule from "@medusajs/medusa/product"
import ClaimsCertModule from "../modules/claims-and-certifications"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
  {
    linkable: ProductModule.linkable.product,
  },
  // @ts-ignore
  (ClaimsCertModule.linkable as any).claimsAndCertifications ?? ClaimsCertModule.linkable["claims_and_certifications"]
)


