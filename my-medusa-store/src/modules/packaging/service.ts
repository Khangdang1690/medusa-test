import { MedusaService } from "@medusajs/framework/utils"
import { PackagingModel } from "./models/packaging"

class PackagingModuleService extends MedusaService({
  Packaging: PackagingModel,
}) {
}

export default PackagingModuleService