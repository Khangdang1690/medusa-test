import { defineRouteConfig } from "@medusajs/admin-sdk"
import { TagSolid } from "@medusajs/icons"
import {
  Container,
  Heading,
  createDataTableColumnHelper,
  DataTable,
  DataTablePaginationState,
  useDataTable,
  Badge,
} from "@medusajs/ui"
import { useMemo, useState } from "react"
import { useMutation, useQuery } from "@tanstack/react-query"
import { sdk } from "../../lib/sdk"

type Brand = {
  id: string
  name: string
  description?: string
  logo_url?: string
  marketing_url?: string
  gln?: string
  other_legal?: string
  address?: unknown
}

type BrandsResponse = {
  brands: Brand[]
  count: number
  limit: number
  offset: number
}

const columnHelper = createDataTableColumnHelper<Brand>()

const columns = [
  columnHelper.accessor("id", { header: "ID" }),
  columnHelper.accessor("name", { header: "Name" }),
  columnHelper.accessor("description", { header: "Description" }),
  columnHelper.accessor("logo_url", {
    header: "Logo URL",
    cell: ({ getValue }) => {
      const url = getValue<string | undefined>()
      return url ? (
        <a href={url} target="_blank" rel="noreferrer" className="text-ui-fg-interactive">
          {url}
        </a>
      ) : (
        "-"
      )
    },
  }),
  columnHelper.accessor("marketing_url", {
    header: "Marketing URL",
    cell: ({ getValue }) => {
      const url = getValue<string | undefined>()
      return url ? (
        <a href={url} target="_blank" rel="noreferrer" className="text-ui-fg-interactive">
          {url}
        </a>
      ) : (
        "-"
      )
    },
  }),
  columnHelper.accessor("gln", { header: "GLN" }),
  columnHelper.accessor("other_legal", { header: "Other Legal" }),
  columnHelper.accessor("address", {
    header: "Address",
    cell: ({ getValue }) => {
      const val = getValue<unknown>()
      return val ? (
        <Badge size="2xsmall">JSON</Badge>
      ) : (
        "-"
      )
    },
  }),
]

const BrandsPage = () => {
  const limit = 15
  const [pagination, setPagination] = useState<DataTablePaginationState>({
    pageSize: limit,
    pageIndex: 0,
  })
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [logoUrl, setLogoUrl] = useState("")
  const [marketingUrl, setMarketingUrl] = useState("")
  const [gln, setGln] = useState("")
  const [otherLegal, setOtherLegal] = useState("")
  const [addressLabel, setAddressLabel] = useState("")
  const [addressValue, setAddressValue] = useState("")
  const [addressType, setAddressType] = useState("PICKUP")
  const [contactName, setContactName] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const [contactPhone, setContactPhone] = useState("")

  const offset = useMemo(() => {
    return pagination.pageIndex * limit
  }, [pagination])

  const { data, isLoading, refetch } = useQuery<BrandsResponse>({
    queryFn: () =>
      sdk.client.fetch(`/admin/brands`, {
        query: {
          limit,
          offset,
          fields: "id,name,description,logo_url,marketing_url,gln,other_legal,address",
        },
      }),
    queryKey: [["brands", limit, offset]],
  })

  type CreateBrandResponse = { brand: Brand }
  const { mutateAsync: createBrand, isPending: isCreating } = useMutation({
    mutationFn: async () => {
      const body = {
        name,
        description,
        logo_url: logoUrl,
        marketing_url: marketingUrl,
        gln,
        other_legal: otherLegal || undefined,
        address: {
          contactName: contactName || undefined,
          contactEmail: contactEmail || undefined,
          contactPhone: contactPhone || undefined,
          addressType,
          label: addressLabel,
          address: addressValue,
        },
      }
      const res = await sdk.client.fetch<CreateBrandResponse>(`/admin/brands`, {
        method: "POST",
        body,
      })
      return res
    },
    onSuccess: async () => {
      await refetch()
      setIsCreateOpen(false)
      setName("")
      setDescription("")
      setLogoUrl("")
      setMarketingUrl("")
      setGln("")
      setOtherLegal("")
      setAddressLabel("")
      setAddressValue("")
      setAddressType("PICKUP")
      setContactName("")
      setContactEmail("")
      setContactPhone("")
    },
  })

  const table = useDataTable({
    columns,
    data: data?.brands || [],
    getRowId: (row) => row.id,
    rowCount: data?.count || 0,
    isLoading,
    pagination: {
      state: pagination,
      onPaginationChange: setPagination,
    },
  })

  return (
    <Container className="divide-y p-0">
      {isCreateOpen ? (
        <>
          <div className="flex items-center justify-between px-6 py-4">
            <Heading>Create Brand</Heading>
            <div className="ml-auto">
              <button
                className="rounded border px-3 py-2 text-sm"
                onClick={() => setIsCreateOpen(false)}
              >
                Back
              </button>
            </div>
          </div>
          <div className="px-6 py-4 grid grid-cols-1 gap-4">
            <div className="grid grid-cols-2 gap-4">
              <label className="text-sm">Name
                <input className="mt-1 w-full border px-2 py-1 rounded" value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <label className="text-sm">GLN
                <input className="mt-1 w-full border px-2 py-1 rounded" value={gln} onChange={(e) => setGln(e.target.value)} />
              </label>
            </div>
            <label className="text-sm">Description
              <textarea className="mt-1 w-full border px-2 py-1 rounded" value={description} onChange={(e) => setDescription(e.target.value)} />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="text-sm">Logo File
                <input
                  type="file"
                  accept="image/*"
                  className="mt-1 w-full"
                  onChange={async (e) => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    try {
                      const { files } = await sdk.admin.upload.create({ files: [file] }) as unknown as { files: { url: string }[] }
                      setLogoUrl(files?.[0]?.url || "")
                    } catch (err) {
                      console.error("Logo upload failed", err)
                    }
                  }}
                />
                {logoUrl && (
                  <div className="mt-1 text-xs break-all">
                    <a href={logoUrl} target="_blank" rel="noreferrer" className="text-ui-fg-interactive">{logoUrl}</a>
                  </div>
                )}
              </label>
              <label className="text-sm">Marketing File
                <input
                  type="file"
                  accept="image/*"
                  className="mt-1 w-full"
                  onChange={async (e) => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    try {
                      const { files } = await sdk.admin.upload.create({ files: [file] }) as unknown as { files: { url: string }[] }
                      setMarketingUrl(files?.[0]?.url || "")
                    } catch (err) {
                      console.error("Marketing upload failed", err)
                    }
                  }}
                />
                {marketingUrl && (
                  <div className="mt-1 text-xs break-all">
                    <a href={marketingUrl} target="_blank" rel="noreferrer" className="text-ui-fg-interactive">{marketingUrl}</a>
                  </div>
                )}
              </label>
            </div>
            <label className="text-sm">Other Legal
              <input className="mt-1 w-full border px-2 py-1 rounded" value={otherLegal} onChange={(e) => setOtherLegal(e.target.value)} />
            </label>
            <div className="grid grid-cols-3 gap-4">
              <label className="text-sm">Address Type
                <select className="mt-1 w-full border px-2 py-1 rounded" value={addressType} onChange={(e) => setAddressType(e.target.value)}>
                  <option value="PICKUP">PICKUP</option>
                  <option value="MANUFACTURING">MANUFACTURING</option>
                  <option value="DELIVERY">DELIVERY</option>
                  <option value="SHIPPING_PORT">SHIPPING_PORT</option>
                  <option value="OTHER">OTHER</option>
                </select>
              </label>
              <label className="text-sm">Address Label
                <input className="mt-1 w-full border px-2 py-1 rounded" value={addressLabel} onChange={(e) => setAddressLabel(e.target.value)} />
              </label>
              <label className="text-sm">Address
                <input className="mt-1 w-full border px-2 py-1 rounded" value={addressValue} onChange={(e) => setAddressValue(e.target.value)} />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <label className="text-sm">Contact Name
                <input className="mt-1 w-full border px-2 py-1 rounded" value={contactName} onChange={(e) => setContactName(e.target.value)} />
              </label>
              <label className="text-sm">Contact Email
                <input type="email" className="mt-1 w-full border px-2 py-1 rounded" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
              </label>
              <label className="text-sm">Contact Phone
                <input className="mt-1 w-full border px-2 py-1 rounded" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} />
              </label>
            </div>
            <div className="flex gap-2">
              <button
                className="rounded bg-ui-fg-interactive text-ui-bg-base px-3 py-2 text-sm disabled:opacity-50"
                onClick={() => createBrand()}
                disabled={isCreating}
              >
                {isCreating ? "Creating..." : "Create"}
              </button>
              <button
                className="rounded border px-3 py-2 text-sm"
                onClick={() => setIsCreateOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </>
      ) : (
        <DataTable instance={table}>
          <DataTable.Toolbar className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
            <Heading>Brands</Heading>
            <div className="ml-auto">
              <button
                className="rounded bg-ui-bg-base shadow hover:bg-ui-bg-subtle px-3 py-2 text-sm"
                onClick={() => setIsCreateOpen(true)}
              >
                Create Brand
              </button>
            </div>
          </DataTable.Toolbar>
          <div className="max-h-[75vh] overflow-auto w-full">
            <DataTable.Table />
          </div>
          <DataTable.Pagination />
        </DataTable>
      )}
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "Brands",
  icon: TagSolid,
})

export default BrandsPage
