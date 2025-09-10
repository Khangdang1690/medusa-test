import { MedusaService } from "@medusajs/framework/utils"
import { ClaimsCertificationsModel } from "./models/claims-and-certifications"

class ClaimsModuleService extends MedusaService({
  ClaimsAndCertifications: ClaimsCertificationsModel,
}) {}

export default ClaimsModuleService


