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
import { useSaveSettings, useSettings } from '@/lib/settings'

// The currency totals are shown in. Saved in the person's encrypted
// settings, so it follows them across devices.
export function MainCurrencyPicker() {
  const { dek } = useKeystore()
  const { data: settings } = useSettings(dek)
  const save = useSaveSettings(dek)

  if (!settings) {
    return null
  }

  const handleChange = (value: string) => {
    save.mutate(
      { ...settings, mainCurrency: value as Currency },
      { onError: () => toast.error("Couldn't save your main currency") },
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
        aria-label="Main currency"
        title="Totals are shown in this currency"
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
