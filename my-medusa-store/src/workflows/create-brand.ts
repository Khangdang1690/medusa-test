// src/workflows/create-brand.ts

import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { BRAND_MODULE } from "../modules/brand"
import BrandModuleService from "../modules/brand/service"
import { createWorkflow, WorkflowResponse } from "@medusajs/framework/workflows-sdk"

export enum AddressType {
  PICKUP = "PICKUP",
  MANUFACTURING = "MANUFACTURING",
  DELIVERY = "DELIVERY",
  SHIPPING_PORT = "SHIPPING_PORT",
  OTHER = "OTHER"
}

export type BrandAddress = {
  contactName?: string
  contactEmail?: string
  contactPhone?: string
  addressType: AddressType
  label: string
  address: string
}

export type CreateBrandStepInput = {
  name: string
  description: string
  logo_url: string
  marketing_url: string
  gln: string
  other_legal?: string
  address: BrandAddress
}

export const createBrandStep = createStep(
  "create-brand-step",
  async (input: CreateBrandStepInput, { container }) => {
    if (!input) {
      return new StepResponse(undefined, undefined)
    }
    const brandModuleService: BrandModuleService = container.resolve(BRAND_MODULE)
    const created = await brandModuleService.createBrands(input)
    let brand = Array.isArray(created) ? created[0] : created

    // Fallback: if service didn't return the created entity, fetch it
    if (!brand || !(brand as any)?.id) {
      const found = await brandModuleService.listBrands(
        { name: input.name },
        { take: 1, order: { created_at: "DESC" as const } }
      )
      brand = found?.[0]
    }
    return new StepResponse(brand, brand?.id)
  },
  async (id: string, { container }) => {
    const brandModuleService: BrandModuleService = container.resolve(BRAND_MODULE)
    await brandModuleService.deleteBrands(id)
  }
)

export type CreateBrandWorkflowInput = CreateBrandStepInput

export const createBrandWorkflow = createWorkflow(
  "create-brand-workflow",
  (input: CreateBrandWorkflowInput) => {
    const brand = createBrandStep(input)
    return new WorkflowResponse(brand)
  }
)