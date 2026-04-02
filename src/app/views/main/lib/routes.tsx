// Core
import { ROUTE_PATHS } from '@/constants/path'
import { RouteObject } from 'react-router-dom'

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
        const { default: Home } = await import('../views/home/page')
        return {
          element: <Home />
        }
      }
    },
    {
      path: 'agent',
      lazy: async () => {
        const { default: Agent } = await import('../views/agent/page')
        return {
          element: <Agent />
        }
      }
    },
    {
      path: 'drafts',
      lazy: async () => {
        const { default: Drafts } = await import('../views/drafts/page')
        return {
          element: <Drafts />
        }
      }
    }
  ]
}

export default mainRoutes
