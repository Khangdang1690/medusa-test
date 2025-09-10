import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { z } from "zod"
import { PostAdminCreateClaimsCert } from "./validators"
import { normalizeLocale, getI18nArray } from "../../utils/i18n"
import { CLAIMS_CERTIFICATIONS_MODULE } from "../../modules/claims-and-certifications"
import ClaimsModuleService from "../../modules/claims-and-certifications/service"

type PostAdminCreateClaimsCertType = z.infer<typeof PostAdminCreateClaimsCert>

export const POST = async (
  req: MedusaRequest<PostAdminCreateClaimsCertType>,
  res: MedusaResponse
) => {
  const service: ClaimsModuleService = req.scope.resolve(CLAIMS_CERTIFICATIONS_MODULE)
  const body = req.validatedBody as PostAdminCreateClaimsCertType
  const created = await service.createClaimsAndCertifications({
    values_i18n: body,
  })
  res.json({ claims_and_certifications: created })
}

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const service: ClaimsModuleService = req.scope.resolve(CLAIMS_CERTIFICATIONS_MODULE)
  const [data, count] = await service.listAndCountClaimsAndCertifications()

  const qLocale = (req.query?.locale as string) || ""
  const acceptLang = ((req.headers?.["accept-language"] as string) || "").split(",")[0]
  const locale = normalizeLocale(qLocale || acceptLang || "en-us")

  const claims_and_certifications = (data as Array<Record<string, unknown>>).map((c) => ({
    ...c,
    values: getI18nArray(c["values_i18n"] as Record<string, string[]> | undefined, locale),
  }))

  res.json({ claims_and_certifications, count })
}


