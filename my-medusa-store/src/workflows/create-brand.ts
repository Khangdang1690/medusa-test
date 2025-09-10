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
    const brandModuleService: BrandModuleService = container.resolve(BRAND_MODULE)
    const brand = await brandModuleService.createBrands(input)
    return new StepResponse(brand, brand.id)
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
    createBrandStep(input)
    return new WorkflowResponse({})
  }
)