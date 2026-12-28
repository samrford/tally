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
import { useT } from '@/lib/language'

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
  const t = useT()

  return (
    <div className="flex">
      <Select
        value={currency}
        onValueChange={(v) => onCurrencyChange(v as Currency)}
        disabled={currencyLocked}
      >
        <SelectTrigger
          className="w-16 shrink-0 rounded-r-none border-r-0"
          aria-label={t.currency.currency}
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
        {...amountInputAttrs(currency, allowZero, t.currency.rupiahHint)}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="rounded-l-none"
        required
      />
    </div>
  )
}
