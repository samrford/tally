import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  LANGUAGES,
  LANGUAGE_NAMES,
  useLanguage,
  useT,
  type Language,
} from '@/lib/language'

// Switches the UI language for this device.
export function LanguagePicker() {
  const { language, setLanguage } = useLanguage()
  const t = useT()

  return (
    <Select
      value={language}
      onValueChange={(value) => setLanguage(value as Language)}
    >
      <SelectTrigger
        className="w-[70px]"
        aria-label={t.language.label}
        title={t.language.label}
      >
        <SelectValue>{language.toUpperCase()}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {LANGUAGES.map((l) => (
          <SelectItem key={l} value={l} lang={l}>
            {LANGUAGE_NAMES[l]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
