import { MedusaService } from "@medusajs/framework/utils"
import { IngredientModel } from "./models/ingredient"

class IngredientModuleService extends MedusaService({
  Ingredient: IngredientModel,
}) {}

export default IngredientModuleService


