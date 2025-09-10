import { MedusaService } from "@medusajs/framework/utils"
import { StockModel } from "./models/stock"

class StockModuleService extends MedusaService({
  Stock: StockModel,
}) {
}

export default StockModuleService