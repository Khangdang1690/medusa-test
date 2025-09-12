import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps, AdminProduct } from "@medusajs/framework/types"
import { clx, Container, Heading, Text, Button } from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../lib/sdk"
import { useEffect, useState } from "react"

type AdminProductWithAllergen = AdminProduct & {
  allergen?: {
    id: string
  }
}

type Allergen = { id: string; values_i18n?: Record<string, unknown> }
type AllergensResponse = { allergens: Allergen[]; count: number; limit: number; offset: number }

const ProductAllergenWidget = ({
  data: product,
}: DetailWidgetProps<AdminProduct>) => {
  const { data: queryResult, refetch: refetchProduct } = useQuery({
    queryFn: () => sdk.admin.product.retrieve(product.id, {
      fields: "+allergen.*",
    }),
    queryKey: [["product", product.id, "allergen"]],
  })

  const allergenId = (queryResult?.product as AdminProductWithAllergen)?.allergen?.id
  const [lang, setLang] = useState<string>("en")
  const [isSaving, setIsSaving] = useState(false)

  const { data: allergensData } = useQuery<AllergensResponse>({
    queryFn: () => sdk.client.fetch(`/admin/allergens`, { query: { limit: 200, offset: 0, fields: "id,values_i18n" } }),
    queryKey: [["allergens", 200, 0]],
  })

  const allergens = (allergensData?.allergens || []).filter((a): a is Allergen => {
    return !!a && typeof a === "object" && typeof (a as any).id === "string"
  })
  const allLangs = Array.from(
    new Set(
      allergens.flatMap((a) => {
        if (!a || !a.values_i18n) return [] as string[]
        const map = a.values_i18n as Record<string, unknown>
        if (map && typeof map === "object") {
          return Object.keys(map)
        }
        return [] as string[]
      })
    )
  )
  const effectiveLang = allLangs.includes(lang) ? lang : (allLangs.includes("en") ? "en" : (allLangs[0] || "en"))

  const productAllergen = (queryResult?.product as any)?.allergen as Allergen | undefined
  const currentAllergen = allergens.find((a) => a.id === allergenId) || (productAllergen && typeof productAllergen === "object" ? productAllergen : undefined)
  const currentValues = Array.isArray(((currentAllergen?.values_i18n || {}) as Record<string, unknown>)[effectiveLang])
    ? ((currentAllergen!.values_i18n as Record<string, unknown>)[effectiveLang] as string[])
    : []
  const [values, setValues] = useState<string[]>(currentValues)

  useEffect(() => {
    setValues(currentValues)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allergenId, effectiveLang, allergensData, queryResult])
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
      let idToLink = allergenId || ""

      if (values.length) {
        const payload = { [effectiveLang]: values }
        const created = await sdk.client.fetch<{ allergen: { id: string } }>(`/admin/allergens`, {
          method: "POST",
          body: payload,
        })
        idToLink = created.allergen.id
      }

      await sdk.client.fetch(`/admin/products/${product.id}/allergen`, {
        method: "POST",
        body: { allergen_id: idToLink || undefined },
      })
      await refetchProduct()
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h2">Allergen</Heading>
        </div>
      </div>

      <div className={clx(`grid grid-cols-2 items-center gap-2 px-6 py-4`)}>
        <Text size="small" weight="plus" leading="compact">
          Language
        </Text>
        <div>
          <select className="w-full border px-2 py-1 rounded" value={effectiveLang} onChange={(e) => setLang(e.target.value)}>
            {allLangs.length === 0 ? (
              <option value="en">en</option>
            ) : (
              allLangs.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))
            )}
          </select>
        </div>
      </div>

      <div className={clx(`grid grid-cols-2 items-start gap-2 px-6 py-4`)}>
        <Text size="small" weight="plus" leading="compact">
          Values ({effectiveLang})
        </Text>
        <div className="flex flex-col gap-2 w-full">
          <div className="flex gap-2">
            <input
              className="flex-1 border px-2 py-1 rounded"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  addValue()
                }
              }}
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
            <Button size="small" onClick={save} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save"}
            </Button>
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

export default ProductAllergenWidget


