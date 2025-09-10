import { model } from "@medusajs/framework/utils"

export const Brand = model.define("brand", {
  id: model.id().primaryKey(),
  name: model.text(),
  description: model.text(),
  logo_url: model.text(),
  marketing_url: model.text(),
  gln: model.text(),
  other_legal: model.text(),
  address: model.json(),
})