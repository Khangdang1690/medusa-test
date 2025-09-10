import { Module } from "@medusajs/framework/utils"
import ClaimsModuleService from "./service"

export const CLAIMS_CERTIFICATIONS_MODULE = "claims_and_certifications"

export default Module(CLAIMS_CERTIFICATIONS_MODULE, {
  service: ClaimsModuleService,
})
