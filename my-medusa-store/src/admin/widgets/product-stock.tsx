import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps, AdminProduct } from "@medusajs/framework/types"
import { clx, Container, Heading, Text, Button, Input, DatePicker, Switch } from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../lib/sdk"
import { useEffect, useState } from "react"

type AdminProductWithStock = AdminProduct & {
  stock?: any
}

const ProductStockWidget = ({ data: product }: DetailWidgetProps<AdminProduct>) => {
  const { data: queryResult, refetch: refetchProduct } = useQuery({
    queryFn: () => sdk.admin.product.retrieve(product.id, { fields: "+stock.*" }),
    queryKey: [["product", product.id, "stock"]],
  })

  const stock = (queryResult?.product as AdminProductWithStock)?.stock as any | undefined

  const [form, setForm] = useState<any>({
    id: undefined,
    shelf_life: 0,
    shelf_life_uom: "days",
    storage_temperature: 0,
    storage_temperature_uom: "C",
    minimum_order_quantity: 1,
    minimum_order_quantity_uom: "units",
    availability_start_date: "",
    availability_end_date: "",
    order_lead_time: 0,
    order_lead_time_uom: "days",
    shelf_stable: false,
    perishable: false,
    peggable: false,
    available_for_private_label: false,
  })
  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)

  useEffect(() => {
    if (stock) {
      setForm({ ...stock })
      const toDate = (iso?: string) => {
        if (!iso) return null
        const d = new Date(iso)
        return isNaN(d.getTime()) ? null : d
      }
      setStartDate(toDate(stock.availability_start_date))
      setEndDate(toDate(stock.availability_end_date))
    }
  }, [stock])

  const set = (key: string, value: any) => setForm((prev: any) => ({ ...prev, [key]: value }))

  const toISO = (d: Date | null) => (d ? d.toISOString() : "")

  const save = async () => {
    const body = { ...form, availability_start_date: toISO(startDate), availability_end_date: toISO(endDate) }
    await sdk.client.fetch(`/admin/products/${product.id}/stock`, { method: "POST", body })
    await refetchProduct()
  }

  const unlink = async () => {
    await sdk.client.fetch(`/admin/products/${product.id}/stock`, { method: "POST", body: {} })
    await refetchProduct()
  }

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h2">Stock</Heading>
        </div>
      </div>

      {([
        ["shelf_life", "Shelf life"],
        ["shelf_life_uom", "Shelf life UOM"],
        ["storage_temperature", "Storage temperature"],
        ["storage_temperature_uom", "Storage temperature UOM"],
        ["minimum_order_quantity", "Minimum order quantity"],
        ["minimum_order_quantity_uom", "Minimum order quantity UOM"],
        ["order_lead_time", "Order lead time"],
        ["order_lead_time_uom", "Order lead time UOM"],
      ] as Array<[string, string]>).map(([key, label]) => (
        <div key={key} className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
          <Text size="small" weight="plus" leading="compact">{label}</Text>
          <Input value={(form as any)[key] ?? ""} onChange={(e) => set(key, ["shelf_life","storage_temperature","minimum_order_quantity","order_lead_time"].includes(key) ? Number(e.target.value) : e.target.value)} />
        </div>
      ))}

      <div className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
        <Text size="small" weight="plus" leading="compact">Availability start</Text>
        <DatePicker value={startDate} onChange={(v) => setStartDate(v as Date | null)} />
      </div>
      <div className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
        <Text size="small" weight="plus" leading="compact">Availability end</Text>
        <DatePicker value={endDate} onChange={(v) => setEndDate(v as Date | null)} />
      </div>

      {([
        ["shelf_stable", "Shelf stable"],
        ["perishable", "Perishable"],
        ["peggable", "Peggable"],
        ["available_for_private_label", "Available for private label"],
      ] as Array<[string, string]>).map(([key, label]) => (
        <div key={key} className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
          <Text size="small" weight="plus" leading="compact">{label}</Text>
          <Switch checked={!!(form as any)[key]} onCheckedChange={(v) => set(key, v)} />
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
  zone: "product.details.after",
})

export default ProductStockWidget


