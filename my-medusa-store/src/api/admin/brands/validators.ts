import { z } from "zod"

export enum AddressType {
  PICKUP = "PICKUP",
  MANUFACTURING = "MANUFACTURING",
  DELIVERY = "DELIVERY",
  SHIPPING_PORT = "SHIPPING_PORT",
  OTHER = "OTHER",
}

export const BrandAddressSchema = z.object({
  contactName: z.string().optional(),
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().optional(),
  addressType: z.nativeEnum(AddressType),
  label: z.string(),
  address: z.string(),
})

export const PostAdminCreateBrand = z.object({
  name: z.string(),
  description: z.string(),
  logo_url: z.string(),
  marketing_url: z.string(),
  gln: z.string(),
  other_legal: z.string().optional(),
  address: BrandAddressSchema,
})

export type PostAdminCreateBrandType = z.infer<typeof PostAdminCreateBrand>


