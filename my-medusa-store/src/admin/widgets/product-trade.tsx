import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps, AdminProduct } from "@medusajs/framework/types"
import { clx, Container, Heading, Text, Button, Input, Tooltip } from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../lib/sdk"
import { useEffect, useState } from "react"

type AdminProductWithTrade = AdminProduct & { trade?: any }

const ProductTradeWidget = ({ data: product }: DetailWidgetProps<AdminProduct>) => {
  const { data: queryResult, refetch: refetchProduct } = useQuery({
    queryFn: () => sdk.admin.product.retrieve(product.id, { fields: "+trade.*" }),
    queryKey: [["product", product.id, "trade"]],
  })

  const trade = (queryResult?.product as AdminProductWithTrade)?.trade as any | undefined

  const [form, setForm] = useState<any>({
    id: undefined,
    customs_classification_type_code: "",
    customs_classification_value: "",
    tariff_code: "",
  })

  useEffect(() => { if (trade) setForm({ ...trade }) }, [trade])
  const set = (key: string, value: any) => setForm((prev: any) => ({ ...prev, [key]: value }))

  const [saving, setSaving] = useState(false)
  const [unlinking, setUnlinking] = useState(false)

  const save = async () => {
    setSaving(true)
    const body = { ...form }
    await sdk.client.fetch(`/admin/products/${product.id}/trade`, { method: "POST", body })
    await refetchProduct()
    setSaving(false)
  }

  const unlink = async () => {
    setUnlinking(true)
    await sdk.client.fetch(`/admin/products/${product.id}/trade`, { method: "POST", body: {} })
    await refetchProduct()
    setUnlinking(false)
  }

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h2">Trade</Heading>
        </div>
      </div>

      {([
        ["customs_classification_type_code", "Customs classification type", "e.g., HS, TARIC"],
        ["customs_classification_value", "Customs classification value", "e.g., 190190, 210690"],
        ["tariff_code", "Tariff code", "National tariff or schedule code"],
      ] as Array<[string, string, string]>).map(([key, label, placeholder]) => (
        <div key={key} className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
          <div className="flex items-center gap-x-2">
            <Text size="small" weight="plus" leading="compact">{label}</Text>
            <Tooltip content={placeholder}><Text size="xsmall" className="text-ui-fg-muted">?</Text></Tooltip>
          </div>
          <Input placeholder={placeholder} value={(form as any)[key] ?? ""} onChange={(e) => set(key, e.target.value)} />
        </div>
      ))}

      <div className={clx(`flex items-center gap-2 px-6 py-4`)}>
        <Button size="small" onClick={save} disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
        <Button size="small" variant="secondary" onClick={unlink} disabled={unlinking}>
          {unlinking ? "Unlinking..." : "Unlink"}
        </Button>
      </div>
    </Container>
  )
}

export const config = defineWidgetConfig({
  zone: "product.details.side.before",
})

export default ProductTradeWidget
