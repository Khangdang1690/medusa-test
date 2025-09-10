import { model } from "@medusajs/framework/utils"

export const IngredientModel = model.define("ingredient", {
  id: model.id().primaryKey(),
  values_i18n: model.json(),
})


