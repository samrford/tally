import toast from 'react-hot-toast'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CURRENCIES, currencySymbol, type Currency } from '@/lib/currency'
import { useKeystore } from '@/lib/keystore'
import { useT } from '@/lib/language'
import { useSaveSettings, useSettings } from '@/lib/settings'

// The currency totals are shown in. Saved in the person's encrypted
// settings, so it follows them across devices.
export function MainCurrencyPicker() {
  const { dek } = useKeystore()
  const { data: settings } = useSettings(dek)
  const save = useSaveSettings(dek)
  const t = useT()

  if (!settings) {
    return null
  }

  const handleChange = (value: string) => {
    save.mutate(
      { ...settings, mainCurrency: value as Currency },
      { onError: () => toast.error(t.currency.mainCurrencySaveFailed) },
    )
  }

  return (
    <Select
      value={settings.mainCurrency}
      onValueChange={handleChange}
      disabled={save.isPending}
    >
      <SelectTrigger
        className="w-[92px]"
        aria-label={t.currency.mainCurrency}
        title={t.currency.mainCurrencyHint}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {CURRENCIES.map((c) => (
          <SelectItem key={c} value={c}>
            {currencySymbol(c)} {c}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
