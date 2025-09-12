import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { Input, Text } from "@medusajs/ui"
import { clx } from "@medusajs/ui"
import { CircleFlag } from "react-circle-flags"
import { countries as countriesData } from "country-data-list"

export interface Country {
  alpha2: string
  alpha3: string
  countryCallingCodes: string[]
  currencies: string[]
  emoji?: string
  ioc: string
  languages: string[]
  name: string
  status: string
}

type CountryDropdownProps = {
  options?: Country[]
  valueAlpha3?: string
  defaultValue?: string
  onChange?: (country: Country) => void
  placeholder?: string
  disabled?: boolean
  slim?: boolean
  id?: string
  className?: string
}

const defaultOptions: Country[] = (countriesData?.all || [])
  .filter((c: Country) => !!c?.name && c?.status !== "deleted" && c?.ioc !== "PRK")
  .map((c: Country) => c)

export function CountryDropdown(props: CountryDropdownProps) {
  const {
    options = defaultOptions,
    valueAlpha3,
    defaultValue,
    onChange,
    placeholder = "Select a country",
    disabled = false,
    slim = false,
    id,
    className,
  } = props

  const containerRef = useRef<HTMLDivElement | null>(null)
  const listRef = useRef<HTMLUListElement | null>(null)

  const controlledSelected = useMemo(() => {
    if (!valueAlpha3) return undefined
    return options.find((c) => c.alpha3 === valueAlpha3)
  }, [options, valueAlpha3])

  const [uncontrolledSelected, setUncontrolledSelected] = useState<Country | undefined>(() => {
    if (!valueAlpha3 && defaultValue) {
      return options.find((c) => c.alpha3 === defaultValue)
    }
    return undefined
  })

  const selectedCountry = controlledSelected ?? uncontrolledSelected

  const [open, setOpen] = useState(false)
  const [inputValue, setInputValue] = useState<string>("")
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1)

  useEffect(() => {
    if (open) {
      setInputValue(selectedCountry?.name || "")
      setHighlightedIndex(-1)
    } else {
      setInputValue("")
      setHighlightedIndex(-1)
    }
  }, [open])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!containerRef.current) return
      if (e.target instanceof Node && containerRef.current.contains(e.target)) {
        return
      }
      setOpen(false)
    }
    document.addEventListener("mousedown", onDocClick)
    return () => document.removeEventListener("mousedown", onDocClick)
  }, [])

  const filtered = useMemo(() => {
    const query = (inputValue || "").trim().toLowerCase()
    if (!query) return options
    return options.filter((c) => c.name.toLowerCase().includes(query))
  }, [options, inputValue])

  const onSelect = useCallback(
    (country: Country) => {
      if (!valueAlpha3) {
        setUncontrolledSelected(country)
      }
      onChange?.(country)
      setOpen(false)
    },
    [onChange, valueAlpha3]
  )

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter")) {
      setOpen(true)
      return
    }

    if (!open) return

    if (e.key === "Escape") {
      setOpen(false)
      return
    }
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setHighlightedIndex((prev) => {
        const next = Math.min(prev + 1, filtered.length - 1)
        scrollItemIntoView(next)
        return next
      })
      return
    }
    if (e.key === "ArrowUp") {
      e.preventDefault()
      setHighlightedIndex((prev) => {
        const next = Math.max(prev - 1, 0)
        scrollItemIntoView(next)
        return next
      })
      return
    }
    if (e.key === "Enter") {
      e.preventDefault()
      const idx = highlightedIndex >= 0 ? highlightedIndex : 0
      const item = filtered[idx]
      if (item) onSelect(item)
      return
    }
  }

  const scrollItemIntoView = (index: number) => {
    if (!listRef.current) return
    const listElement = listRef.current
    const item = listElement.children.item(index) as HTMLElement | null
    if (!item) return
    const itemTop = item.offsetTop
    const itemBottom = itemTop + item.offsetHeight
    const viewTop = listElement.scrollTop
    const viewBottom = viewTop + listElement.clientHeight
    if (itemTop < viewTop) {
      listElement.scrollTop = itemTop
    } else if (itemBottom > viewBottom) {
      listElement.scrollTop = itemBottom - listElement.clientHeight
    }
  }

  const handleInputFocus = () => {
    if (!disabled) setOpen(true)
  }

  const displayValue = selectedCountry?.name || ""

  return (
    <div ref={containerRef} className={clx("relative", className)}>
      <div className={clx("flex items-center gap-x-2")}> 
        {selectedCountry && slim && (
          <div className="inline-flex items-center justify-center w-5 h-5 shrink-0 overflow-hidden rounded-full">
            <CircleFlag countryCode={selectedCountry.alpha2.toLowerCase()} height={20} />
          </div>
        )}
        <Input
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={id ? `${id}-listbox` : undefined}
          placeholder={placeholder}
          disabled={disabled}
          value={open ? inputValue : displayValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={handleInputFocus}
          onClick={handleInputFocus}
          onKeyDown={onKeyDown}
        />
        <Text className="text-ui-fg-subtle select-none">▾</Text>
      </div>

      {open && (
        <div
          className={clx(
            "absolute left-0 right-0 top-full z-[50] mt-1 rounded-md border bg-ui-bg-base shadow-md",
            "max-h-60 overflow-auto"
          )}
        >
          <ul
            ref={listRef}
            id={id ? `${id}-listbox` : undefined}
            role="listbox"
            aria-label="Countries"
            className="py-1"
          >
            {filtered.length === 0 && (
              <li className="px-3 py-2">
                <Text className="text-ui-fg-muted">No country found</Text>
              </li>
            )}
            {filtered.map((option, index) => {
              const isSelected = option.alpha3 === selectedCountry?.alpha3
              const isActive = index === highlightedIndex
              return (
                <li
                  key={`${option.alpha3}-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  className={clx(
                    "flex cursor-pointer items-center gap-2 px-3 py-2",
                    isActive ? "bg-ui-bg-base-pressed" : "hover:bg-ui-bg-base-hover"
                  )}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => onSelect(option)}
                >
                  <div className="inline-flex items-center justify-center w-5 h-5 shrink-0 overflow-hidden rounded-full">
                    <CircleFlag countryCode={option.alpha2.toLowerCase()} height={20} />
                  </div>
                  <Text className="truncate" title={option.name}>{option.name}</Text>
                  {isSelected && (
                    <Text className="ml-auto">✓</Text>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}

export default CountryDropdown


