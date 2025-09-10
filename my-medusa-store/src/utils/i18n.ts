import { z } from "zod"

export function normalizeLocale(locale: string): string {
  return locale.trim().toLowerCase().replace(/_/g, "-")
}

export const LocaleKeySchema = z
  .string()
  .min(2)
  .transform((s) => normalizeLocale(s))

export const I18nTextSchema = z
  .record(LocaleKeySchema, z.string().min(1).trim())
  .refine((m) => !!(m["en-us"] || m["en"]), {
    message: "English (en or en-us) is required",
  })

export type I18nText = Record<string, string>

export function getI18nText(
  map: I18nText | null | undefined,
  locale: string,
  fallback: string = "en-us"
): string {
  if (!map) return ""
  const loc = normalizeLocale(locale)
  if (map[loc]) return map[loc]
  const base = loc.split("-")[0]
  if (map[base]) return map[base]
  if (map[fallback]) return map[fallback]
  return map["en"] || ""
}

export function flattenI18n(
  map: I18nText | null | undefined,
  key: string
): Record<string, string> {
  const out: Record<string, string> = {}
  if (!map) return out
  for (const [k, v] of Object.entries(map)) {
    const normalized = normalizeLocale(k)
    const field = `${key}_${normalized.replace(/-/g, "_")}`
    out[field] = v
  }
  return out
}

// Arrays of strings (i18n)
export const I18nStringArraySchema = z
  .record(LocaleKeySchema, z.array(z.string().min(1)).min(1))
  .refine((m) => !!(m["en-us"] || m["en"]), {
    message: "English (en or en-us) is required",
  })

export type I18nStringArray = Record<string, string[]>

export function getI18nArray(
  map: I18nStringArray | null | undefined,
  locale: string,
  fallback: string = "en-us"
): string[] {
  if (!map) return []
  const loc = normalizeLocale(locale)
  if (map[loc]) return map[loc]
  const base = loc.split("-")[0]
  if (map[base]) return map[base]
  if (map[fallback]) return map[fallback]
  return map["en"] || []
}

export function flattenI18nArray(
  map: I18nStringArray | null | undefined,
  key: string
): Record<string, string[]> {
  const out: Record<string, string[]> = {}
  if (!map) return out
  for (const [k, v] of Object.entries(map)) {
    const normalized = normalizeLocale(k)
    const field = `${key}_${normalized.replace(/-/g, "_")}`
    out[field] = v
  }
  return out
}


