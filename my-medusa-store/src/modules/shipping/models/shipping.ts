import { model } from "@medusajs/framework/utils"

export const ShippingModel = model.define("shipping", {
  id: model.id().primaryKey(),
  case_weight: model.number(),
  case_weight_uom: model.text(),
  case_dimensions_uom: model.text(),
  case_dimensions_height: model.number(),
  case_dimensions_width: model.number(),
  case_dimensions_depth: model.number(),
  cases_per_pallet: model.number(),
  cases_per_pallet_layer: model.text(),
  case_cube: model.number(),
  case_cube_uom: model.text(),
  ti: model.number(),
  hi: model.number(),
  shipping_temperature: model.number(),
  shipping_temperature_uom: model.text(),
})