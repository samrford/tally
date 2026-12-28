// All of Tally's UI text in English, the default language. Every other
// language has the same shape (see Messages), so a missing translation is a
// type error. Text with values in it is a function.

import type { Category } from '@/lib/flows'

// Supabase's auth errors come back in English. A language can translate
// them by error code; a code it leaves out shows Supabase's own message.
export type AuthErrorMessages = Partial<Record<string, string>>

const authErrors: AuthErrorMessages = {}

export const english = {
  common: {
    cancel: 'Cancel',
    save: 'Save',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    close: 'Close',
    done: 'Done',
    loading: 'Loading…',
    dashboard: 'Dashboard',
  },

  theme: {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    current: (theme: string) => `Theme: ${theme}`,
    switch: (theme: string) => `Theme: ${theme} (click to switch)`,
  },

  language: {
    label: 'Language',
  },

  authForm: {
    continueWith: (provider: string) => `Continue with ${provider}`,
    orWithEmail: 'Or with email',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    password: 'Password',
  },

  authErrors,

  login: {
    title: 'Welcome back',
    description: 'Sign in to track your finances',
    submit: 'Sign in',
    noAccount: "Don't have an account?",
    signUp: 'Sign up',
  },

  signup: {
    title: 'Create your account',
    description: 'Get started in seconds',
    checkEmailTitle: 'Check your email',
    checkEmailDescription: (email: string) =>
      `We've sent a confirmation link to ${email}.`,
    submit: 'Create account',
    haveAccount: 'Already have an account?',
    signIn: 'Sign in',
  },

  authCallback: {
    failed: 'Sign-in didn’t complete',
    timeout:
      'Session never established. Most likely cause: the redirect URL isn’t in Supabase’s allow-list, or cookies on .samford.uk aren’t being set. Check the browser console + Application > Cookies tab.',
    backToLogin: 'Back to login',
  },

  unlock: {
    title: 'Unlock Tally',
    description: 'Enter your data passphrase to view your finances.',
    passphrase: 'Passphrase',
    wrongPassphrase: 'Wrong passphrase. Try again.',
    submit: 'Unlock',
  },

  setupPassphrase: {
    title: 'Set your data passphrase',
    description:
      'This encrypts everything you put into Tally. It is separate from your login.',
    warningTitle: 'Write this down somewhere safe.',
    warningBody:
      'If you forget it, your data cannot be recovered - your data is encrypted end to end, meaning not even the developers can access it. There is no reset.',
    passphrase: 'Passphrase',
    passphrasePlaceholder: (min: number) => `At least ${min} characters`,
    confirm: 'Confirm passphrase',
    confirmPlaceholder: 'Type it again',
    submit: 'Continue',
    tooShort: (min: number) => `Passphrase must be at least ${min} characters`,
    mismatch: 'Passphrases do not match',
    saveFailed: 'Could not save passphrase. Please try again.',
  },

  // Page titles for each direction of money.
  directions: {
    out: 'Outgoings',
    in: 'Income',
  },

  dashboard: {
    signedInAs: (email: string) => `Signed in as ${email}`,
    signOut: 'Sign out',
    savings: 'Savings',
    pension: 'Pension',
    comingSoon: 'Coming soon',
    pendingEstimates: (count: number): string =>
      count === 1
        ? 'variable estimate to update'
        : 'variable estimates to update',
    salaryCalculatorDescription:
      'Work out take-home from gross salary, pension and other deductions — then save it as recurring income.',
    ukPaye: 'UK PAYE',
  },

  currency: {
    mainCurrency: 'Main currency',
    mainCurrencyHint: 'Totals are shown in this currency',
    mainCurrencySaveFailed: "Couldn't save your main currency",
    currency: 'Currency',
    rupiahHint: 'Whole rupiah, like 1500000 or 1.500.000',
    rateFailed: "Couldn't get an exchange rate, so totals can't be shown yet.",
    rateLoading: 'Getting the exchange rate…',
    convertedAt: (rate: string, date: string) =>
      `Converted at £1 = ${rate} (ECB, ${date})`,
  },

  categories: {
    rent: 'Rent',
    bills: 'Bills',
    loans: 'Loans',
    food: 'Food',
    fun: 'Fun',
    other: 'Other',
    salary: 'Salary',
    freelance: 'Freelance',
    bonus: 'Bonus',
    dividend: 'Dividend',
    refund: 'Refund',
    gift: 'Gift',
  } satisfies Record<Category, string>,

  frequency: {
    weekly: 'Weekly',
    fortnightly: 'Fortnightly',
    everyWeeks: (weeks: number) => `Every ${weeks} weeks`,
    monthly: 'Monthly',
    yearly: 'Yearly',
    everyMonths: (months: number) => `Every ${months} months`,
  },

  flows: {
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    selectMonth: 'Select month',
    today: 'Today',
    monthTotal: (month: string) => `${month} total`,
    byCategory: 'By category',
    recurring: 'Recurring',
    addRecurring: 'Add recurring',
    nothingRecurring: 'Nothing recurring this month.',
    oneOffs: (month: string) => `One-offs (${month})`,
    addOneOff: 'Add one-off',
    noOneOffs: (month: string) => `No one-offs in ${month}.`,
    unsavedChanges: 'You have unsaved changes. Discard them?',
    deleteRecurring: {
      in: (name: string) => `Delete recurring income "${name}"?`,
      out: (name: string) => `Delete recurring outgoing "${name}"?`,
    },
    deleteOneOff: (name: string) => `Delete "${name}"?`,
    addRecurringTitle: {
      in: 'Add recurring income',
      out: 'Add recurring outgoing',
    },
    editRecurringTitle: {
      in: 'Edit recurring income',
      out: 'Edit recurring outgoing',
    },
    addOneOffTitle: {
      in: 'Add one-off income',
      out: 'Add one-off outgoing',
    },
    editOneOffTitle: {
      in: 'Edit one-off income',
      out: 'Edit one-off outgoing',
    },
    aboutEstimate: 'About this estimate',
    estimateHint: 'Estimate from baseline — enter actual value for the month.',
  },

  forms: {
    name: 'Name',
    recurringNamePlaceholder: 'Netflix, Council tax…',
    oneOffNamePlaceholder: 'Birthday gift, train ticket…',
    amount: 'Amount',
    baselineEstimate: 'Baseline estimate',
    category: 'Category',
    repeatsEvery: 'Repeats every',
    period: 'Period',
    unit: 'Unit',
    weeks: 'Weeks',
    months: 'Months',
    startDate: 'Start date',
    endDate: 'End date (optional)',
    noEnd: 'No end',
    variable: 'Variable amount (set per month)',
    currencyLocked: 'To change currency, set an end date and add a new one.',
    date: 'Date',
  },

  datePicker: {
    placeholder: 'Pick a date',
    clear: 'Clear date',
  },

  monthPicker: {
    previousYear: 'Previous year',
    nextYear: 'Next year',
  },

  chart: {
    empty: 'Nothing to chart yet.',
    total: 'Total',
  },

  quickAdd: {
    title: 'Quick add',
    heading: {
      out: 'Add outgoing',
      in: 'Add income',
    },
    direction: {
      out: 'Out',
      in: 'In',
    },
    kind: {
      'one-off': 'One-off',
      recurring: 'Recurring',
    },
    saved: 'Saved',
    savedKind: {
      'one-off': { in: 'One-off income', out: 'One-off outgoing' },
      recurring: { in: 'Recurring income', out: 'Recurring outgoing' },
    },
    addAnother: 'Add another',
  },

  taxCalc: {
    title: 'Salary calculator',
    taxYear: (year: string) => `UK tax year ${year} · England, Wales & NI`,
    intro:
      "Enter your gross salary and pre-tax deductions. We'll work out your tax, NI, and monthly take-home — then you can save it straight to your income.",
    emptyState: 'Enter your gross salary to see the breakdown.',
    lockedError: 'Locked — please unlock first',
    notPositiveError: 'Net take-home must be greater than zero',
    saved: 'Saved as recurring income',
    saveFailed: 'Failed to save income',
    saveTitle: 'Save as recurring income',
    // Either side of the take-home amount.
    saveHint: {
      before: 'Adds your net monthly take-home of',
      after:
        '— what actually lands in your bank after tax, NI and deductions — starting today.',
    },
    defaultName: 'Salary',
    saveButton: 'Save as income',

    annualGross: 'Annual gross salary',
    perMonthBeforeDeductions: (amount: string) =>
      `${amount}/month before any deductions`,
    pensionSacrifice: 'Pension salary sacrifice',
    perMonthFromGross: (amount: string) =>
      `${amount}/month from your gross before tax + NI`,
    otherDeductions: 'Other deductions',
    otherDeductionsHint:
      'Optional — add things like cycle-to-work, share scheme, private health, gym…',
    deductionNamePlaceholder: 'Cycle to work',
    monthlyAmount: 'Monthly amount',
    removeDeduction: 'Remove deduction',
    preTax: 'Pre-tax (salary sacrifice)',
    postTax: 'Post-tax',

    monthlyTakeHome: 'Monthly take-home',
    perYear: (amount: string) => `${amount} per year`,
    perYearShort: (amount: string) => `${amount}/yr`,
    effectiveRate: 'Effective tax + NI',
    ofGross: 'of gross',
    grossSalary: 'Gross salary',
    beforeDeductions: 'Before any deductions',
    pension: 'Pension',
    pensionPercent: (percent: number) => `${percent}% salary sacrifice`,
    preTaxDeduction: 'Pre-tax deduction',
    salarySacrifice: 'Salary sacrifice',
    taxablePay: 'Taxable pay',
    incomeTax: 'Income tax',
    ukTaxYear: (year: string) => `UK ${year}`,
    nationalInsurance: 'National Insurance',
    niClass: 'Class 1 employee',
    postTaxDeduction: 'Post-tax deduction',
    fromTakeHome: 'From take-home',
    takeHomePay: 'Take-home pay',
    whereEachPoundGoes: 'Where each £1 goes',
    barOtherPreTax: 'Other pre-tax',
    barNi: 'NI',
    barOtherPostTax: 'Other post-tax',
    barTakeHome: 'Take-home',
  },
}

export type Messages = typeof english
