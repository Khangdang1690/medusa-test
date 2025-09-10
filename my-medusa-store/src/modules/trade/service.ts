import { MedusaService } from "@medusajs/framework/utils"
import { TradeModel } from "./models/trade"

class TradeModuleService extends MedusaService({
  Trade: TradeModel,
}) {
}

export default TradeModuleService