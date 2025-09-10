import { model } from "@medusajs/framework/utils"

export const TradeModel = model.define("trade", {
  id: model.id().primaryKey(),
  customs_classification_type_code: model.text(),
  customs_classification_value: model.text(),
  tariff_code: model.text(),
})

export default TradeModel