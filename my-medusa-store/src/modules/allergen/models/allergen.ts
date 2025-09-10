import { model } from "@medusajs/framework/utils"

export const AllergenModel = model.define("allergen", {
  id: model.id().primaryKey(),
  values_i18n: model.json(),
})


