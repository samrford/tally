import { createFileRoute } from '@tanstack/react-router'
import { MonthlyFlowsView } from '@/components/MonthlyFlowsView'
import { INCOME_CATEGORIES } from '@/lib/flows'
import { requireUnlocked } from '@/lib/routeGuards'
import { useT } from '@/lib/language'

export const Route = createFileRoute('/income')({
  beforeLoad: ({ context, location }) => requireUnlocked(context, location),
  component: IncomePage,
})

function IncomePage() {
  const t = useT()
  return (
    <MonthlyFlowsView
      direction="in"
      title={t.directions.in}
      categories={INCOME_CATEGORIES}
    />
  )
}
