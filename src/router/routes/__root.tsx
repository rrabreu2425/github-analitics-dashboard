import { createRootRoute } from '@tanstack/react-router'
import { AppLayout } from '../../components/layout/AppLayout'

export const Route = createRootRoute({
  component: RootComponent,
})

// eslint-disable-next-line react-refresh/only-export-components
function RootComponent() {
  return <AppLayout />
}
