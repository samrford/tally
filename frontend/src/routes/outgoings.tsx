import { createFileRoute } from '@tanstack/react-router'
import { MonthlyFlowsView } from '@/components/MonthlyFlowsView'
import { OUTGOING_CATEGORIES } from '@/lib/flows'
import { requireUnlocked } from '@/lib/routeGuards'
import { useT } from '@/lib/language'

export const Route = createFileRoute('/outgoings')({
  beforeLoad: ({ context, location }) => requireUnlocked(context, location),
  component: OutgoingsPage,
})

function OutgoingsPage() {
  const t = useT()
  return (
    <MonthlyFlowsView
      direction="out"
      title={t.directions.out}
      categories={OUTGOING_CATEGORIES}
    />
  )
}
