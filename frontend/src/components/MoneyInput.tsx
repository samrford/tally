import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  CURRENCIES,
  amountInputAttrs,
  currencySymbol,
  type Currency,
} from '@/lib/currency'

// An amount input with its currency picker in front of it.
export function MoneyInput({
  id,
  value,
  onValueChange,
  currency,
  onCurrencyChange,
  allowZero,
  currencyLocked = false,
}: {
  id: string
  value: string
  onValueChange: (value: string) => void
  currency: Currency
  onCurrencyChange: (currency: Currency) => void
  allowZero: boolean
  currencyLocked?: boolean
}) {
  const attrs = amountInputAttrs(currency)
  const smallest = currency === 'IDR' ? '1' : '0.01'
  const min = allowZero ? '0' : smallest

  return (
    <div className="flex">
      <Select
        value={currency}
        onValueChange={(v) => onCurrencyChange(v as Currency)}
        disabled={currencyLocked}
      >
        <SelectTrigger
          className="w-16 shrink-0 rounded-r-none border-r-0"
          aria-label="Currency"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {CURRENCIES.map((c) => (
            <SelectItem key={c} value={c}>
              {currencySymbol(c)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input
        id={id}
        type="number"
        {...attrs}
        min={min}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="rounded-l-none"
        required
      />
    </div>
  )
}
