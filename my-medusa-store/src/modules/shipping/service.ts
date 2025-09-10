import { MedusaService } from "@medusajs/framework/utils"
import { ShippingModel } from "./models/shipping"

class ShippingModuleService extends MedusaService({
  Shipping: ShippingModel,
}) {
}

export default ShippingModuleService