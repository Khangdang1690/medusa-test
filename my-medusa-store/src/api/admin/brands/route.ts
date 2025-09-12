import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { createBrandWorkflow, CreateBrandWorkflowInput } from "../../../workflows/create-brand"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")
  const defaultFields = [
    "id",
    "name",
    "description",
    "logo_url",
    "marketing_url",
    "gln",
    "other_legal",
    "address",
  ]

  const effectiveQueryConfig = {
    isList: true,
    ...(req.queryConfig || {}),
    fields: (req.queryConfig as any)?.fields || defaultFields,
  }

  const {
    data: brands,
    metadata: { count, take, skip } = {},
  } = await query.graph({
    entity: "brand",
    ...effectiveQueryConfig,
  })

  res.json({
    brands,
    count,
    limit: take,
    offset: skip,
  })
}

export const POST = async (
  req: MedusaRequest<CreateBrandWorkflowInput>,
  res: MedusaResponse
) => {
  const { result } = await createBrandWorkflow(req.scope).run({
    input: req.validatedBody as CreateBrandWorkflowInput,
  })

  res.json({ brand: result })
}


