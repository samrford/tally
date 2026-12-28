import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import {
  ArrowDownCircle,
  ArrowUpCircle,
  Calculator,
  LogOut,
  PiggyBank,
  Wallet,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguagePicker } from '@/components/LanguagePicker'
import { MainCurrencyPicker } from '@/components/MainCurrencyPicker'
import { ConversionNote } from '@/components/ConversionNote'
import { PageBackdrop } from '@/components/PageBackdrop'
import { useAuth } from '@/lib/auth'
import { useKeystore } from '@/lib/keystore'
import { requireUnlocked } from '@/lib/routeGuards'
import {
  useFlows,
  type FlowDirection,
  type RecurringFlow,
  type OneOffFlow,
} from '@/lib/flows'
import { amountForMonth, isActiveInMonth } from '@/lib/occurrences'
import { flowCurrency, type MoneyAmount } from '@/lib/currency'
import { useTotalsInMainCurrency } from '@/lib/totals'
import { formatMonth } from '@/lib/format'
import { useLanguage, useT } from '@/lib/language'

export const Route = createFileRoute('/')({
  beforeLoad: ({ context, location }) => requireUnlocked(context, location),
  component: DashboardPage,
})

function currentMonth(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

function DashboardPage() {
  const { user, signOut } = useAuth()
  const { clearDek, dek } = useKeystore()
  const navigate = useNavigate()
  const t = useT()

  const { data, isLoading } = useFlows(dek)
  const ym = currentMonth()

  // This month's amounts for one direction, each in its own currency.
  const amountsForDirection = (direction: FlowDirection): MoneyAmount[] => {
    const flows = data ?? []
    const recurring = flows
      .filter(
        (f): f is RecurringFlow =>
          f.kind === 'recurring' && f.direction === direction,
      )
      .filter((r) => isActiveInMonth(r, ym))
      .map((r) => ({
        amount: amountForMonth(r, ym).pence,
        currency: flowCurrency(r),
      }))
    const oneOff = flows
      .filter(
        (f): f is OneOffFlow =>
          f.kind === 'one-off' && f.direction === direction,
      )
      .filter((o) => o.date.startsWith(ym))
      .map((o) => ({ amount: o.amount, currency: flowCurrency(o) }))
    return [...recurring, ...oneOff]
  }

  // Variable recurring items still showing their baseline estimate for this
  // month — i.e. user hasn't entered an actual override yet.
  const pendingEstimatesForDirection = (direction: FlowDirection): number => {
    const flows = data ?? []
    return flows
      .filter(
        (f): f is RecurringFlow =>
          f.kind === 'recurring' &&
          f.direction === direction &&
          f.variable === true,
      )
      .filter((r) => isActiveInMonth(r, ym))
      .filter((r) => r.overrides?.[ym] === undefined).length
  }

  const outgoingsAmounts = amountsForDirection('out')
  const incomeAmounts = amountsForDirection('in')
  const totals = useTotalsInMainCurrency(dek, [
    ...outgoingsAmounts,
    ...incomeAmounts,
  ])
  const outgoingsTotal = totals.formatTotal(totals.totalIn(outgoingsAmounts))
  const incomeTotal = totals.formatTotal(totals.totalIn(incomeAmounts))
  const outgoingsPending = pendingEstimatesForDirection('out')
  const incomePending = pendingEstimatesForDirection('in')

  const handleSignOut = async () => {
    clearDek()
    await signOut()
    navigate({ to: '/login' })
  }

  return (
    <div className="min-h-screen p-4 relative overflow-hidden">
      <PageBackdrop />

      <div className="max-w-5xl mx-auto space-y-8 relative">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/tallylogotransp.png"
              alt="Tally"
              className="h-12 w-auto object-contain shrink-0"
            />
            <div>
              <h1 className="text-3xl font-bold leading-none">Tally</h1>
              <p className="text-sm text-muted-foreground mt-1">
                {t.dashboard.signedInAs(user?.email ?? '')}
              </p>
            </div>
          </div>
          <div className="flex gap-2 ml-auto">
            <MainCurrencyPicker />
            <LanguagePicker />
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              {t.dashboard.signOut}
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <StatCard
            to="/outgoings"
            icon={<ArrowUpCircle className="h-10 w-10" />}
            title={t.directions.out}
            total={outgoingsTotal}
            pendingEstimates={outgoingsPending}
            isLoading={isLoading}
            ym={ym}
          />
          <StatCard
            to="/income"
            icon={<ArrowDownCircle className="h-10 w-10" />}
            title={t.directions.in}
            total={incomeTotal}
            pendingEstimates={incomePending}
            isLoading={isLoading}
            ym={ym}
          />
          <ComingSoonCard
            icon={<PiggyBank className="h-10 w-10" />}
            title={t.dashboard.savings}
          />
          <ComingSoonCard
            icon={<Wallet className="h-10 w-10" />}
            title={t.dashboard.pension}
          />
        </div>

        {totals.needsRate && (
          <ConversionNote
            rate={totals.rate.data}
            isError={totals.rate.isError}
          />
        )}

        <div>
          <Link to="/tax-calculator" className="block group">
            <Card className="transition-all group-hover:border-primary/50 group-hover:shadow-lg cursor-pointer">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="text-primary">
                  <Calculator className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{t.taxCalc.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t.dashboard.salaryCalculatorDescription}
                  </p>
                </div>
                <span className="text-xs uppercase tracking-wide text-muted-foreground hidden sm:block">
                  {t.dashboard.ukPaye}
                </span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  to,
  icon,
  title,
  total,
  pendingEstimates,
  isLoading,
  ym,
}: {
  to: string
  icon: React.ReactNode
  title: string
  total: string
  pendingEstimates: number
  isLoading: boolean
  ym: string
}) {
  const { language } = useLanguage()
  const t = useT()
  return (
    <Link to={to} className="block group">
      <Card className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-lg cursor-pointer">
        <CardContent className="p-8 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="text-primary">{icon}</div>
            <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
              {formatMonth(ym, language)}
            </span>
          </div>
          <h3 className="text-2xl font-semibold">{title}</h3>
          <div className="text-4xl font-bold tabular-nums">
            {isLoading ? (
              <span className="text-muted-foreground">—</span>
            ) : (
              total
            )}
          </div>
          {pendingEstimates > 0 && (
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold tabular-nums">
                {pendingEstimates}
              </span>
              <span className="text-xs text-muted-foreground">
                {t.dashboard.pendingEstimates(pendingEstimates)}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}

function ComingSoonCard({
  icon,
  title,
}: {
  icon: React.ReactNode
  title: string
}) {
  const t = useT()
  return (
    <Card className="h-full opacity-50">
      <CardContent className="p-8 space-y-4">
        <div className="text-muted-foreground">{icon}</div>
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">
          {t.dashboard.comingSoon}
        </p>
      </CardContent>
    </Card>
  )
}
