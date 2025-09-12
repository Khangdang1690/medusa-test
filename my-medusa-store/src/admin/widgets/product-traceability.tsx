import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps, AdminProduct } from "@medusajs/framework/types"
import { clx, Container, Heading, Text, Button, Input, DatePicker } from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../lib/sdk"
import { useEffect, useState } from "react"

type AdminProductWithTraceability = AdminProduct & { traceability?: any }

const ProductTraceabilityWidget = ({ data: product }: DetailWidgetProps<AdminProduct>) => {
  const { data: queryResult, refetch: refetchProduct } = useQuery({
    queryFn: () => sdk.admin.product.retrieve(product.id, { fields: "+traceability.*" }),
    queryKey: [["product", product.id, "traceability"]],
  })

  const trace = (queryResult?.product as AdminProductWithTraceability)?.traceability as any | undefined

  const [form, setForm] = useState<any>({
    id: undefined,
    lot: "",
    batch: "",
    harvest: "",
    production: "",
    expiration: "",
    origin_name: "",
    origin_country: "",
    certifications: "",
    supplier_gln: "",
    distributor_gln: "",
  })
  const [harvest, setHarvest] = useState<Date | null>(null)
  const [production, setProduction] = useState<Date | null>(null)
  const [expiration, setExpiration] = useState<Date | null>(null)

  useEffect(() => {
    if (trace) {
      setForm({ ...trace })
      const toDate = (iso?: string) => {
        if (!iso) return null
        const d = new Date(iso)
        return isNaN(d.getTime()) ? null : d
      }
      setHarvest(toDate(trace.harvest))
      setProduction(toDate(trace.production))
      setExpiration(toDate(trace.expiration))
    }
  }, [trace])

  const set = (key: string, value: any) => setForm((prev: any) => ({ ...prev, [key]: value }))
  const toISO = (d: Date | null) => (d ? d.toISOString() : "")

  const save = async () => {
    const body = { ...form, harvest: toISO(harvest), production: toISO(production), expiration: toISO(expiration) }
    await sdk.client.fetch(`/admin/products/${product.id}/traceability`, { method: "POST", body })
    await refetchProduct()
  }

  const unlink = async () => {
    await sdk.client.fetch(`/admin/products/${product.id}/traceability`, { method: "POST", body: {} })
    await refetchProduct()
  }

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h2">Traceability</Heading>
        </div>
      </div>

      {([
        ["lot", "Lot"],
        ["batch", "Batch"],
        ["origin_name", "Origin name"],
        ["origin_country", "Origin country"],
        ["certifications", "Certifications"],
        ["supplier_gln", "Supplier GLN"],
        ["distributor_gln", "Distributor GLN"],
      ] as Array<[string, string]>).map(([key, label]) => (
        <div key={key} className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
          <Text size="small" weight="plus" leading="compact">{label}</Text>
          <Input value={(form as any)[key] ?? ""} onChange={(e) => set(key, e.target.value)} />
        </div>
      ))}

      {([
        ["harvest", "Harvest"],
        ["production", "Production"],
        ["expiration", "Expiration"],
      ] as Array<[string, string]>).map(([key, label]) => (
        <div key={key} className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
          <Text size="small" weight="plus" leading="compact">{label}</Text>
          {key === "harvest" && <DatePicker value={harvest} onChange={(v) => setHarvest(v as Date | null)} />}
          {key === "production" && <DatePicker value={production} onChange={(v) => setProduction(v as Date | null)} />}
          {key === "expiration" && <DatePicker value={expiration} onChange={(v) => setExpiration(v as Date | null)} />}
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

export default ProductTraceabilityWidget


