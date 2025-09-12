import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps, AdminProduct } from "@medusajs/framework/types"
import { clx, Container, Heading, Text, Button } from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../lib/sdk"
import { useEffect, useState } from "react"

type AdminProductWithCAC = AdminProduct & {
  claims_and_certifications?: { id: string }
}

type CAC = { id: string; values_i18n?: Record<string, unknown> }
type CACResponse = { claims: CAC[]; count: number; limit: number; offset: number }

const ProductClaimsCertsWidget = ({
  data: product,
}: DetailWidgetProps<AdminProduct>) => {
  const { data: queryResult, refetch: refetchProduct } = useQuery({
    queryFn: () => sdk.admin.product.retrieve(product.id, {
      fields: "+claims_and_certifications.*",
    }),
    queryKey: [["product", product.id, "claims_and_certifications"]],
  })

  const currentId = (queryResult?.product as AdminProductWithCAC)?.claims_and_certifications?.id
  const [lang, setLang] = useState<string>("en")
  const [isSaving, setIsSaving] = useState(false)

  const { data: cacData } = useQuery<CACResponse>({
    queryFn: () => sdk.client.fetch(`/admin/claims-and-certifications`, { query: { limit: 200, offset: 0, fields: "id,values_i18n" } }),
    queryKey: [["claims-and-certifications", 200, 0]],
  })

  const items = (cacData?.claims || []).filter((a): a is CAC => !!a && typeof (a as any).id === "string")
  const allLangs = Array.from(new Set(items.flatMap((a) => {
    const map = a?.values_i18n as Record<string, unknown> | undefined
    return map && typeof map === "object" ? Object.keys(map) : []
  })))
  const effectiveLang = allLangs.includes(lang) ? lang : (allLangs.includes("en") ? "en" : (allLangs[0] || "en"))

  const productItem = (queryResult?.product as any)?.claims_and_certifications as CAC | undefined
  const selected = items.find((a) => a.id === currentId) || (productItem && typeof productItem === "object" ? productItem : undefined)
  const currentValues = Array.isArray(((selected?.values_i18n || {}) as Record<string, unknown>)[effectiveLang])
    ? ((selected!.values_i18n as Record<string, unknown>)[effectiveLang] as string[])
    : []
  const [values, setValues] = useState<string[]>(currentValues)

  useEffect(() => {
    setValues(currentValues)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentId, effectiveLang, cacData, queryResult])
  const [draft, setDraft] = useState("")

  const addValue = () => {
    const v = draft.trim()
    if (!v) return
    setValues((prev) => Array.from(new Set([...prev, v])))
    setDraft("")
  }

  const removeValue = (v: string) => {
    setValues((prev) => prev.filter((x) => x !== v))
  }

  const save = async () => {
    setIsSaving(true)
    try {
      if (values.length) {
        await sdk.client.fetch(`/admin/products/${product.id}/claims-and-certifications`, {
          method: "POST",
          body: { lang: effectiveLang, values },
        })
      } else {
        await sdk.client.fetch(`/admin/products/${product.id}/claims-and-certifications`, {
          method: "POST",
          body: { id: currentId || undefined },
        })
      }
      await refetchProduct()
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h2">Claims & Certifications</Heading>
        </div>
      </div>
      <div className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
        <Text size="small" weight="plus" leading="compact">Language</Text>
        <div>
          <select className="w-full border px-2 py-1 rounded" value={effectiveLang} onChange={(e) => setLang(e.target.value)}>
            {allLangs.length === 0 ? (
              <option value="en">en</option>
            ) : (
              allLangs.map((l) => (<option key={l} value={l}>{l}</option>))
            )}
          </select>
        </div>
      </div>
      <div className={clx(`grid grid-cols-2 items-start gap-2 px-6 py-4`)}>
        <Text size="small" weight="plus" leading="compact">Values ({effectiveLang})</Text>
        <div className="flex flex-col gap-2 w-full">
          <div className="flex gap-2">
            <input
              className="flex-1 border px-2 py-1 rounded"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addValue() } }}
              placeholder="Type a value and press Enter"
            />
            <Button size="small" variant="secondary" onClick={addValue} disabled={!draft.trim()}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {values.map((v) => (
              <span key={v} className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs">
                {v}
                <button className="text-ui-fg-muted hover:text-ui-fg-base" onClick={() => removeValue(v)}>✕</button>
              </span>
            ))}
            {!values.length && <Text size="xsmall" className="text-ui-fg-muted">No values yet</Text>}
          </div>
          <div className="flex gap-2">
            <Button size="small" onClick={save} disabled={isSaving}>{isSaving ? "Saving..." : "Save"}</Button>
            <Button size="small" variant="secondary" onClick={() => setValues([])}>Clear values</Button>
          </div>
        </div>
      </div>
    </Container>
  )
}

export const config = defineWidgetConfig({
  zone: "product.details.after",
})

export default ProductClaimsCertsWidget


