import { model } from "@medusajs/framework/utils"

export const PackagingModel = model.define("packaging", {
  id: model.id().primaryKey(),
  sellable_unit_name: model.text(),
  sellable_unit_count: model.number(),
  sellable_unit_count_type: model.text(),
  sellable_unit_per_case: model.number(),
  sellable_unit_weight: model.number(),
  sellable_unit_weight_uom: model.text(),
  sellable_unit_dimensions_uom: model.text(),
  sellable_unit_dimensions_height: model.number(),
  sellable_unit_dimensions_width: model.number(),
  sellable_unit_dimensions_depth: model.number(),
})