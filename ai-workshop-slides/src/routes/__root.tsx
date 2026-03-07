import { createRootRoute, Outlet } from '@tanstack/react-router'
import { buildHead } from '@/seo/build-head'

export const Route = createRootRoute({
  head: () => buildHead(),
  component: () => <Outlet />,
})

