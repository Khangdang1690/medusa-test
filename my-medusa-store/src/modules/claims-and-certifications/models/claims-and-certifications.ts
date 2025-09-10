import { model } from "@medusajs/framework/utils"

export const ClaimsCertificationsModel = model.define("claims_and_certifications", {
  id: model.id().primaryKey(),
  values_i18n: model.json(),
})


