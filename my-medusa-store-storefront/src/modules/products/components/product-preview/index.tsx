import { Text } from "@medusajs/ui"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  // const pricedProduct = await listProducts({
  //   regionId: region.id,
  //   queryParams: { id: [product.id!] },
  // }).then(({ response }) => response.products[0])

  // if (!pricedProduct) {
  //   return null
  // }

  const { cheapestPrice } = getProductPrice({
    product,
  })

  const ingredientValues: string[] = (() => {
    const ing: any = (product as any)?.ingredient
    if (!ing) return []
    const values_i18n = ing.values_i18n as Record<string, unknown> | undefined
    if (!values_i18n || typeof values_i18n !== "object") return []
    const en = (values_i18n["en"] || values_i18n[Object.keys(values_i18n)[0] || ""]) as unknown
    return Array.isArray(en) ? (en as string[]) : []
  })()

  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group">
      <div data-testid="product-wrapper">
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          size="full"
          isFeatured={isFeatured}
        />
        <div className="flex txt-compact-medium mt-4 justify-between">
          <Text className="text-ui-fg-subtle" data-testid="product-title">
            {product.title}
          </Text>
          <div className="text-ui-fg-subtle" data-testid="product-category">
            {product.categories?.map((category) => category.name).join(", ")}
          </div>
          <div className="flex items-center gap-x-2">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div>
        {ingredientValues.length > 0 && (
          <div className="txt-compact-small text-ui-fg-subtle mt-1" data-testid="product-ingredients">
            {ingredientValues.join(", ")}
          </div>
        )}
      </div>  
    </LocalizedClientLink>
  )
}
