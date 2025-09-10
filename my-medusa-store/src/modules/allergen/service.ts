import { MedusaService } from "@medusajs/framework/utils"
import { AllergenModel } from "./models/allergen"

class AllergenModuleService extends MedusaService({
  Allergen: AllergenModel,
}) {}

export default AllergenModuleService


