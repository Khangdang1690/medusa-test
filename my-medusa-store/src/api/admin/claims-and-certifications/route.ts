import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { CLAIMS_CERTIFICATIONS_MODULE } from "../../../modules/claims-and-certifications"
import ClaimsModuleService from "../../../modules/claims-and-certifications/service"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")

  const {
    data: claims,
    metadata: { count, take, skip } = {},
  } = await query.graph({
    entity: "claims_and_certifications",
    ...req.queryConfig,
  })

  res.json({
    claims,
    count,
    limit: take,
    offset: skip,
  })
}

export const POST = async (
  req: MedusaRequest<Record<string, string[]>>,
  res: MedusaResponse
) => {
  const service: ClaimsModuleService = req.scope.resolve(CLAIMS_CERTIFICATIONS_MODULE)
  const body = req.validatedBody as Record<string, string[]>
  const created = await service.createClaimsAndCertifications({ values_i18n: body })
  const item = Array.isArray(created) ? created[0] : created
  res.json({ claims_and_certifications: item })
}
