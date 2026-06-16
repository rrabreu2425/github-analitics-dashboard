import { createFileRoute } from '@tanstack/react-router';
import { Developers } from '../../features/developers/pages/developers';

export const Route = createFileRoute('/developers')({
  component: DevelopersPage,
})

// eslint-disable-next-line react-refresh/only-export-components
function DevelopersPage() {
  return <Developers />
}
