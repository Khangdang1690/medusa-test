import { createProductsWorkflow } from "@medusajs/medusa/core-flows"
import { StepResponse } from "@medusajs/framework/workflows-sdk"
import { Modules } from "@medusajs/framework/utils"
import { LinkDefinition } from "@medusajs/framework/types"
import { BRAND_MODULE } from "../../modules/brand"
import BrandModuleService from "../../modules/brand/service"
import { ALLERGEN_MODULE } from "../../modules/allergen"
import { INGREDIENT_MODULE } from "../../modules/ingredient"
import { CLAIMS_CERTIFICATIONS_MODULE } from "../../modules/claims-and-certifications"

createProductsWorkflow.hooks.productsCreated(
  // Step (do)
  async ({ products, additional_data }, { container }) => {
    const link = container.resolve("link")
    const logger = container.resolve("logger")

    const links: LinkDefinition[] = []

    // brand (optional if you want to keep it optional)
    if (additional_data?.brand_id) {
      const brandModuleService: BrandModuleService = container.resolve(BRAND_MODULE)
      await brandModuleService.retrieveBrand(additional_data.brand_id as string)
      products.forEach((p) =>
        links.push({
          [Modules.PRODUCT]: { product_id: p.id },
          [BRAND_MODULE]: { brand_id: additional_data.brand_id },
        })
      )
    }

    // one-to-one for allergen, ingredient, claims
    const pushOneToOne = (id: string | undefined, moduleToken: string, key: string) => {
      if (!id) return
      products.forEach((p) => links.push({ [Modules.PRODUCT]: { product_id: p.id }, [moduleToken]: { [key]: id } }))
    }

    pushOneToOne(additional_data?.allergen_id as string | undefined, ALLERGEN_MODULE, "allergen_id")
    pushOneToOne(additional_data?.ingredient_id as string | undefined, INGREDIENT_MODULE, "ingredient_id")
    pushOneToOne(
      additional_data?.claims_and_certification_id as string | undefined,
      CLAIMS_CERTIFICATIONS_MODULE,
      "claims_and_certifications_id"
    )

    pushOneToOne(additional_data?.packaging_id as string | undefined, "packaging", "packaging_id")
    pushOneToOne(additional_data?.publish_id as string | undefined, "publish", "publish_id")
    pushOneToOne(additional_data?.shipping_id as string | undefined, "shipping", "shipping_id")
    pushOneToOne(additional_data?.stock_id as string | undefined, "stock", "stock_id")
    pushOneToOne(additional_data?.traceability_id as string | undefined, "traceability", "traceability_id")
    pushOneToOne(additional_data?.trade_id as string | undefined, "trade", "trade_id")

    if (links.length) {
      await link.create(links)
      logger.info("Linked product to related modules")
    }

    return new StepResponse(links, links)
  },
  // Compensation (undo)
  async (links, { container }) => {
    if (!links?.length) {
      return
    }
    const link = container.resolve("link")
    await link.dismiss(links)
  }
)