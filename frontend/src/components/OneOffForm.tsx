import {
  useImperativeHandle,
  useMemo,
  useState,
  type FormEvent,
  type Ref,
} from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DialogFooter } from '@/components/ui/dialog'
import { DatePicker } from '@/components/DatePicker'
import { type Category } from '@/lib/flows'
import { todayISO } from '@/lib/format'
import { amountToInput, inputToAmount, type Currency } from '@/lib/currency'
import type { FormHandle } from '@/components/RecurringForm'
import { MoneyInput } from '@/components/MoneyInput'

export interface OneOffFormValues {
  name: string
  amount: number // minor units
  currency: Currency
  category: Category
  date: string
}

interface Props {
  ref?: Ref<FormHandle>
  initial?: OneOffFormValues
  defaultDate?: string
  defaultCurrency?: Currency
  categories: readonly Category[]
  onSubmit: (plain: OneOffFormValues) => Promise<void>
  onCancel: () => void
  submitLabel?: string
  cancelLabel?: string
  isLoading?: boolean
}

export function OneOffForm({
  ref,
  initial,
  defaultDate,
  defaultCurrency = 'GBP',
  categories,
  onSubmit,
  onCancel,
  submitLabel = 'Add',
  cancelLabel = 'Cancel',
  isLoading,
}: Props) {
  const baseline = useMemo(
    () => ({
      name: initial?.name ?? '',
      amount: initial ? amountToInput(initial.amount, initial.currency) : '',
      currency: initial?.currency ?? defaultCurrency,
      category: (initial?.category ?? categories[0]) as Category,
      date: initial?.date ?? defaultDate ?? todayISO(),
    }),
    [initial, defaultDate, defaultCurrency, categories],
  )

  const [name, setName] = useState(baseline.name)
  const [amount, setAmount] = useState(baseline.amount)
  const [currency, setCurrency] = useState<Currency>(baseline.currency)
  const [category, setCategory] = useState<Category>(baseline.category)
  const [date, setDate] = useState(baseline.date)

  const isDirty =
    name !== baseline.name ||
    amount !== baseline.amount ||
    currency !== baseline.currency ||
    category !== baseline.category ||
    date !== baseline.date

  useImperativeHandle(ref, () => ({ isDirty: () => isDirty }), [isDirty])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await onSubmit({
      name: name.trim(),
      amount: inputToAmount(amount, currency),
      currency,
      category,
      date,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="one-name">Name</Label>
        <Input
          id="one-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Birthday gift, train ticket…"
          autoFocus
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor="one-amount">Amount</Label>
          <MoneyInput
            id="one-amount"
            value={amount}
            onValueChange={setAmount}
            currency={currency}
            onCurrencyChange={setCurrency}
            allowZero={false}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="one-category">Category</Label>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as Category)}
          >
            <SelectTrigger id="one-category" className="capitalize">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c} className="capitalize">
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="one-date">Date</Label>
        <DatePicker id="one-date" value={date} onChange={setDate} />
      </div>

      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {submitLabel}
        </Button>
      </DialogFooter>
    </form>
  )
}
