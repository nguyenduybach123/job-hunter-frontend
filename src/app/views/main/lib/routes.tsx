// Core
import { ROUTE_PATHS } from '@/constants/path'
import { RouteObject } from 'react-router-dom'
import jobRoutes from '../views/jobs/lib/routes'

// App routes
const mainRoutes: RouteObject = {
  path: ROUTE_PATHS.app.path,
  lazy: async () => {
    const { default: Main } = await import('../layout')
    return {
      element: <Main />
    }
  },
  children: [
    {
      index: true,
      lazy: async () => {
        const { default: Dashboard } = await import('../views/dashboard/page')
        return {
          element: <Dashboard />
        }
      }
    },
    {
      path: 'history',
      lazy: async () => {
        const { default: Home } = await import('../views/history/page')
        return {
          element: <Home />
        }
      }
    },
    {
      path: 'mail',
      lazy: async () => {
        const { default: Mail } = await import('../views/mail/page')
        return {
          element: <Mail />
        }
      }
    },
    {
      path: 'radar',
      lazy: async () => {
        const { default: Radar } = await import('../views/radar/page')
        return {
          element: <Radar />
        }
      }
    },
    jobRoutes
  ]
}

export default mainRoutes
