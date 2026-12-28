// The UI language. English is the default. The choice is kept per device,
// like the theme, so it also applies on the pages shown before unlock.

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { english, type Messages } from '@/i18n/en'
import { indonesian } from '@/i18n/id'

export const LANGUAGES = ['en', 'id'] as const
export type Language = (typeof LANGUAGES)[number]

// Each language's name in that language, for the picker.
export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  id: 'Bahasa Indonesia',
}

const MESSAGES: Record<Language, Messages> = {
  en: english,
  id: indonesian,
}

const STORAGE_KEY = 'tally-language'

// A saved choice wins. Otherwise the first of the browser's languages that
// Tally has, else English.
export function initialLanguage(
  saved: string | null,
  browserLanguages: readonly string[],
): Language {
  const savedLanguage = LANGUAGES.find((l) => l === saved)
  if (savedLanguage) {
    return savedLanguage
  }
  for (const tag of browserLanguages) {
    let code = tag.toLowerCase().split('-')[0]
    // Older Android reports Indonesian by its old code, "in".
    if (code === 'in') {
      code = 'id'
    }
    const browserLanguage = LANGUAGES.find((l) => l === code)
    if (browserLanguage) {
      return browserLanguage
    }
  }
  return 'en'
}

interface LanguageContextType {
  language: Language
  setLanguage: (language: Language) => void
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() =>
    initialLanguage(localStorage.getItem(STORAGE_KEY), navigator.languages),
  )

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = (l: Language) => {
    localStorage.setItem(STORAGE_KEY, l)
    setLanguageState(l)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

// The UI text in the current language.
export function useT(): Messages {
  return MESSAGES[useLanguage().language]
}
