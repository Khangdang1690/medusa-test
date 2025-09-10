import { z } from "zod"

export const PostAdminCreateBrand = z.object({
  name: z.string(),
  description: z.string(),
  logo_url: z.string(),
  marketing_url: z.string(),
  gln: z.string(),
  other_legal: z.string(),
  address: z.any(), // or a stricter shape if you defined a JSON structure
})