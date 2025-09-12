import { defineMiddlewares, validateAndTransformQuery, validateAndTransformBody } from "@medusajs/framework/http"
import { createFindParams } from "@medusajs/medusa/api/utils/validators"
import { PostAdminCreateBrand } from "./admin/brands/validators"
import { z } from "zod"


export const GetBrandsSchema = createFindParams()

export default defineMiddlewares({
  routes: [
    {
      matcher: "/admin/products",
      method: ["POST"],
      additionalDataValidator: {
        // one-to-one
        allergen_id: z.string().min(1),
        ingredient_id: z.string().min(1),
        claims_and_certification_id: z.string().min(1),
        packaging_id: z.string().min(1),
        publish_id: z.string().min(1),
        shipping_id: z.string().min(1),
        stock_id: z.string().min(1),
        traceability_id: z.string().min(1),
        trade_id: z.string().min(1),
      },
    },
    {
      matcher: "/admin/allergens",
      method: ["GET"],
      middlewares: [
        validateAndTransformQuery(
          GetBrandsSchema,
          {
            defaults: [
              "id",
              "values_i18n",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/brands",
      method: ["GET"],
      middlewares: [
        validateAndTransformQuery(
          GetBrandsSchema,
          {
            defaults: [
              "id",
              "name",
              "description",
              "logo_url",
              "marketing_url",
              "gln",
              "other_legal",
              "address",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/brands",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(PostAdminCreateBrand),
      ],
    },
    {
      matcher: "/admin/products/:id/allergen",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            allergen_id: z.string().optional(),
            lang: z.string().optional(),
            values: z.array(z.string()).optional(),
            values_i18n: z.object({}).catchall(z.array(z.string())).optional(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/products/:id/brand",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({ brand_id: z.string().optional() })
        ),
      ],
    },
    {
      matcher: "/admin/ingredients",
      method: ["GET"],
      middlewares: [
        validateAndTransformQuery(
          GetBrandsSchema,
          {
            defaults: [
              "id",
              "values_i18n",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/ingredients",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({}).catchall(z.array(z.string()))
        ),
      ],
    },
    {
      matcher: "/admin/products/:id/ingredient",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            ingredient_id: z.string().optional(),
            lang: z.string().optional(),
            values: z.array(z.string()).optional(),
            values_i18n: z.object({}).catchall(z.array(z.string())).optional(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/claims-and-certifications",
      method: ["GET"],
      middlewares: [
        validateAndTransformQuery(
          GetBrandsSchema,
          {
            defaults: [
              "id",
              "values_i18n",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/claims-and-certifications",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({}).catchall(z.array(z.string()))
        ),
      ],
    },
    {
      matcher: "/admin/products/:id/claims-and-certifications",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            lang: z.string().optional(),
            values: z.array(z.string()).optional(),
            values_i18n: z.object({}).catchall(z.array(z.string())).optional(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/packaging",
      method: ["GET"],
      middlewares: [
        validateAndTransformQuery(
          GetBrandsSchema,
          {
            defaults: [
              "id",
              "sellable_unit_name",
              "sellable_unit_count",
              "sellable_unit_count_type",
              "sellable_unit_per_case",
              "sellable_unit_weight",
              "sellable_unit_weight_uom",
              "sellable_unit_dimensions_uom",
              "sellable_unit_dimensions_height",
              "sellable_unit_dimensions_width",
              "sellable_unit_dimensions_depth",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/packaging",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            sellable_unit_name: z.string(),
            sellable_unit_count: z.number(),
            sellable_unit_count_type: z.string(),
            sellable_unit_per_case: z.number(),
            sellable_unit_weight: z.number(),
            sellable_unit_weight_uom: z.string(),
            sellable_unit_dimensions_uom: z.string(),
            sellable_unit_dimensions_height: z.number(),
            sellable_unit_dimensions_width: z.number(),
            sellable_unit_dimensions_depth: z.number(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/products/:id/packaging",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            sellable_unit_name: z.string().optional(),
            sellable_unit_count: z.number().optional(),
            sellable_unit_count_type: z.string().optional(),
            sellable_unit_per_case: z.number().optional(),
            sellable_unit_weight: z.number().optional(),
            sellable_unit_weight_uom: z.string().optional(),
            sellable_unit_dimensions_uom: z.string().optional(),
            sellable_unit_dimensions_height: z.number().optional(),
            sellable_unit_dimensions_width: z.number().optional(),
            sellable_unit_dimensions_depth: z.number().optional(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/publish",
      method: ["GET"],
      middlewares: [
        validateAndTransformQuery(
          GetBrandsSchema,
          {
            defaults: [
              "id",
              "published_start_date",
              "published_end_date",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/publish",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            published_start_date: z.string().datetime(),
            published_end_date: z.string().datetime().optional(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/products/:id/publish",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            published_start_date: z.string().datetime().optional(),
            published_end_date: z.string().datetime().optional(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/stock",
      method: ["GET"],
      middlewares: [
        validateAndTransformQuery(
          GetBrandsSchema,
          {
            defaults: [
              "id",
              "shelf_life",
              "shelf_life_uom",
              "storage_temperature",
              "storage_temperature_uom",
              "minimum_order_quantity",
              "minimum_order_quantity_uom",
              "availability_start_date",
              "availability_end_date",
              "order_lead_time",
              "order_lead_time_uom",
              "shelf_stable",
              "perishable",
              "peggable",
              "available_for_private_label",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/stock",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            shelf_life: z.number(),
            shelf_life_uom: z.string(),
            storage_temperature: z.number(),
            storage_temperature_uom: z.string(),
            minimum_order_quantity: z.number(),
            minimum_order_quantity_uom: z.string(),
            availability_start_date: z.string().datetime(),
            availability_end_date: z.string().datetime().optional(),
            order_lead_time: z.number(),
            order_lead_time_uom: z.string(),
            shelf_stable: z.boolean(),
            perishable: z.boolean(),
            peggable: z.boolean(),
            available_for_private_label: z.boolean(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/products/:id/stock",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            shelf_life: z.number().optional(),
            shelf_life_uom: z.string().optional(),
            storage_temperature: z.number().optional(),
            storage_temperature_uom: z.string().optional(),
            minimum_order_quantity: z.number().optional(),
            minimum_order_quantity_uom: z.string().optional(),
            availability_start_date: z.string().datetime().optional(),
            availability_end_date: z.string().datetime().optional(),
            order_lead_time: z.number().optional(),
            order_lead_time_uom: z.string().optional(),
            shelf_stable: z.boolean().optional(),
            perishable: z.boolean().optional(),
            peggable: z.boolean().optional(),
            available_for_private_label: z.boolean().optional(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/traceability",
      method: ["GET"],
      middlewares: [
        validateAndTransformQuery(
          GetBrandsSchema,
          {
            defaults: [
              "id",
              "lot",
              "batch",
              "harvest",
              "production",
              "expiration",
              "origin_name",
              "origin_country",
              "certifications",
              "supplier_gln",
              "distributor_gln",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/traceability",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            lot: z.string(),
            batch: z.string(),
            harvest: z.string().datetime(),
            production: z.string().datetime(),
            expiration: z.string().datetime(),
            origin_name: z.string(),
            origin_country: z.string(),
            certifications: z.string(),
            supplier_gln: z.string(),
            distributor_gln: z.string(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/products/:id/traceability",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            lot: z.string().optional(),
            batch: z.string().optional(),
            harvest: z.string().datetime().optional(),
            production: z.string().datetime().optional(),
            expiration: z.string().datetime().optional(),
            origin_name: z.string().optional(),
            origin_country: z.string().optional(),
            certifications: z.string().optional(),
            supplier_gln: z.string().optional(),
            distributor_gln: z.string().optional(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/trade",
      method: ["GET"],
      middlewares: [
        validateAndTransformQuery(
          GetBrandsSchema,
          {
            defaults: [
              "id",
              "customs_classification_type_code",
              "customs_classification_value",
              "tariff_code",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/trade",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            customs_classification_type_code: z.string(),
            customs_classification_value: z.string(),
            tariff_code: z.string(),
          })
        ),
      ],
    },
    {
      matcher: "/admin/products/:id/trade",
      method: ["POST"],
      middlewares: [
        validateAndTransformBody(
          z.object({
            id: z.string().optional(),
            customs_classification_type_code: z.string().optional(),
            customs_classification_value: z.string().optional(),
            tariff_code: z.string().optional(),
          })
        ),
      ],
    },
  ],
})