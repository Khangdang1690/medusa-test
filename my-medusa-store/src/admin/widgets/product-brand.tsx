import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps, AdminProduct } from "@medusajs/framework/types"
import { clx, Container, Heading, Text, Button } from "@medusajs/ui"
import { useMutation, useQuery } from "@tanstack/react-query"
import { sdk } from "../lib/sdk"

type BrandInfo = {
  name?: string
  description?: string
  logo_url?: string
  marketing_url?: string
  gln?: string
  other_legal?: string
  address?: unknown
}

type AdminProductWithBrand = AdminProduct & {
  brand?: BrandInfo
}

const ProductBrandWidget = ({ 
  data: product,
}: DetailWidgetProps<AdminProduct>) => {
  const { data: queryResult, refetch } = useQuery({
    queryFn: () => sdk.admin.product.retrieve(product.id, {
      fields: "+brand.*",
    }),
    queryKey: [["product", product.id]],
  })
  const brand = (queryResult?.product as AdminProductWithBrand)?.brand
  const rows = [
    { label: "Name", value: brand?.name },
    { label: "Description", value: brand?.description },
    { label: "Logo URL", value: brand?.logo_url },
    { label: "Marketing URL", value: brand?.marketing_url },
    { label: "GLN", value: brand?.gln },
    { label: "Other Legal", value: brand?.other_legal },
    { label: "Address", value: brand?.address ? JSON.stringify(brand.address, null, 2) : undefined },
  ]

  const { data: brandsData } = useQuery<{ brands: Array<{ id: string; name?: string }> }>({
    queryFn: () => sdk.client.fetch(`/admin/brands`, { query: { limit: 200, offset: 0, fields: "id,name" } }),
    queryKey: [["brands", 200, 0]],
  })

  const { mutateAsync: linkBrand, isPending } = useMutation({
    mutationFn: async (brandId?: string) => {
      return sdk.client.fetch(`/admin/products/${product.id}/brand`, { method: "POST", body: { brand_id: brandId } })
    },
    onSuccess: () => refetch(),
  })

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h2">Brand</Heading>
        </div>
      </div>
      {rows.map(({ label, value }, index) => (
        <div
          key={index}
          className={clx(
            `text-ui-fg-subtle grid grid-cols-2 items-center px-6 py-4`
          )}
        >
          <Text size="small" weight="plus" leading="compact">
            {label}
          </Text>

          <Text
            size="small"
            leading="compact"
            className="whitespace-pre-line text-pretty"
          >
            {value ?? "-"}
          </Text>
        </div>
      ))}

      <div className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
        <Text size="small" weight="plus" leading="compact">
          Link to brand
        </Text>
        <div className="flex items-center gap-2 w-full">
          <select
            className="flex-1 border px-2 py-1 rounded"
            defaultValue={""}
            onChange={(e) => linkBrand(e.target.value || undefined)}
          >
            <option value="">None</option>
            {(brandsData?.brands || []).map((b) => (
              <option key={b.id} value={b.id}>{b.name || b.id}</option>
            ))}
          </select>
          <Button size="small" disabled={isPending} onClick={() => refetch()}>Refresh</Button>
        </div>
      </div>
    </Container>
  )
}

export const config = defineWidgetConfig({
  zone: "product.details.side.before",
})

export default ProductBrandWidget