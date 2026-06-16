import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '../../features/dashboard/pages/dashboard';

export const Route = createFileRoute('/')({
  component: HomePage,
})

// eslint-disable-next-line react-refresh/only-export-components
function HomePage() {
  return <Dashboard />
}
