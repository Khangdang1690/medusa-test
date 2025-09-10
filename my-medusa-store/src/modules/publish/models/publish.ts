import { model } from "@medusajs/framework/utils"

export const PublishModel = model.define("publish", {
  id: model.id().primaryKey(),
  published_start_date: model.dateTime(),
  published_end_date: model.dateTime(),
})
