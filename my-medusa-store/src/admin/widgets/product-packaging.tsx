import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps, AdminProduct } from "@medusajs/framework/types"
import { clx, Container, Heading, Text, Button, Input } from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../lib/sdk"
import { useEffect, useState } from "react"

type AdminProductWithPackaging = AdminProduct & {
  packaging?: { id: string }
}

type Packaging = {
  id?: string
  sellable_unit_name: string
  sellable_unit_count: number
  sellable_unit_count_type: string
  sellable_unit_per_case: number
  sellable_unit_weight: number
  sellable_unit_weight_uom: string
  sellable_unit_dimensions_uom: string
  sellable_unit_dimensions_height: number
  sellable_unit_dimensions_width: number
  sellable_unit_dimensions_depth: number
}

const ProductPackagingWidget = ({ data: product }: DetailWidgetProps<AdminProduct>) => {
  const { data: queryResult, refetch: refetchProduct } = useQuery({
    queryFn: () => sdk.admin.product.retrieve(product.id, { fields: "+packaging.*" }),
    queryKey: [["product", product.id, "packaging"]],
  })

  const packaging = (queryResult?.product as AdminProductWithPackaging)?.packaging as unknown as Packaging | undefined

  const [form, setForm] = useState<Packaging>({
    id: undefined,
    sellable_unit_name: "",
    sellable_unit_count: 0,
    sellable_unit_count_type: "",
    sellable_unit_per_case: 0,
    sellable_unit_weight: 0,
    sellable_unit_weight_uom: "",
    sellable_unit_dimensions_uom: "",
    sellable_unit_dimensions_height: 0,
    sellable_unit_dimensions_width: 0,
    sellable_unit_dimensions_depth: 0,
  })

  useEffect(() => {
    if (packaging) {
      setForm({ ...(packaging as any) })
    }
  }, [packaging])

  const set = (key: keyof Packaging, value: any) => setForm((prev) => ({ ...prev, [key]: value }))

  const save = async () => {
    const body: any = { ...form }
    await sdk.client.fetch(`/admin/products/${product.id}/packaging`, {
      method: "POST",
      body,
    })
    await refetchProduct()
  }

  const unlink = async () => {
    await sdk.client.fetch(`/admin/products/${product.id}/packaging`, {
      method: "POST",
      body: {},
    })
    await refetchProduct()
  }

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h2">Packaging (sellable unit)</Heading>
        </div>
      </div>

      {([
        ["sellable_unit_name", "Name"],
        ["sellable_unit_count", "Count"],
        ["sellable_unit_count_type", "Count Type"],
        ["sellable_unit_per_case", "Per Case"],
        ["sellable_unit_weight", "Weight"],
        ["sellable_unit_weight_uom", "Weight UOM"],
        ["sellable_unit_dimensions_uom", "Dimensions UOM"],
        ["sellable_unit_dimensions_height", "Height"],
        ["sellable_unit_dimensions_width", "Width"],
        ["sellable_unit_dimensions_depth", "Depth"],
      ] as Array<[keyof Packaging, string]>).map(([key, label]) => (
        <div key={key as string} className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
          <Text size="small" weight="plus" leading="compact">{label}</Text>
          <Input
            value={(form as any)[key] ?? ""}
            onChange={(e) => {
              const v = e.target.value
              const numKeys: Array<keyof Packaging> = [
                "sellable_unit_count",
                "sellable_unit_weight",
                "sellable_unit_dimensions_height",
                "sellable_unit_dimensions_width",
                "sellable_unit_dimensions_depth",
              ]
              set(key, numKeys.includes(key) ? Number(v) : v)
            }}
          />
        </div>
      ))}

      <div className={clx(`flex items-center gap-2 px-6 py-4`)}>
        <Button size="small" onClick={save}>Save</Button>
        <Button size="small" variant="secondary" onClick={unlink}>Unlink</Button>
      </div>
    </Container>
  )
}

export const config = defineWidgetConfig({
  zone: "product.details.side.after",
})

export default ProductPackagingWidget


