import { model } from "@medusajs/framework/utils"

export const StockModel = model.define("stock", {
  id: model.id().primaryKey(),
  shelf_life: model.number(),
  shelf_life_uom: model.text(),
  storage_temperature: model.number(),
  storage_temperature_uom: model.text(),
  minimum_order_quantity: model.number(),
  minimum_order_quantity_uom: model.text(),
  availability_start_date: model.dateTime(),
  availability_end_date: model.dateTime(),
  order_lead_time: model.number(),
  order_lead_time_uom: model.text(),
  shelf_stable: model.boolean(),
  perishable: model.boolean(),
  peggable: model.boolean(),
  available_for_private_label: model.boolean()
})