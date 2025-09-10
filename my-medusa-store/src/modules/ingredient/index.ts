import { Module } from "@medusajs/framework/utils"
import IngredientModuleService from "./service"

export const INGREDIENT_MODULE = "ingredient"

export default Module(INGREDIENT_MODULE, {
  service: IngredientModuleService,
})
