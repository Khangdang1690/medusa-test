import { model } from "@medusajs/framework/utils"

export const TraceabilityModel = model.define("traceability", {
  id: model.id().primaryKey(),
  lot: model.text(),
  batch: model.text(),
  harvest: model.dateTime(),
  production: model.dateTime(),
  expiration: model.dateTime(),
  origin_name: model.text(),
  origin_country: model.text(),
  certifications: model.text(),
  supplier_gln: model.text(),
  distributor_gln: model.text(),
})