import { MedusaService } from "@medusajs/framework/utils"
import { PublishModel } from "./models/publish"

class PublishModuleService extends MedusaService({
  Publish: PublishModel,
}) {
  
}

export default PublishModuleService