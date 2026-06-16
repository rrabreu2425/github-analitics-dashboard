import { createFileRoute } from '@tanstack/react-router'
import { Repositories } from '../../features/repositories/pages/repositories'

export const Route = createFileRoute('/repositories')({
  component: RepositoriesPage,
})

// eslint-disable-next-line react-refresh/only-export-components
function RepositoriesPage() {
  return <Repositories />
}
