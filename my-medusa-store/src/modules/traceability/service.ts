import { MedusaService } from "@medusajs/framework/utils"
import { TraceabilityModel } from "./models/traceability"

class TraceabilityModuleService extends MedusaService({
  Traceability: TraceabilityModel,
}) {
}

export default TraceabilityModuleService