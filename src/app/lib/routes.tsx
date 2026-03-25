// Core
import { RouteObject } from 'react-router'

// App
import { ROUTE_PATHS } from '@/constants/path'

// App routes
const appRoutes: RouteObject[] = [
  {
    children: [
      // App
      {
        path: ROUTE_PATHS.app.path,
        lazy: async () => {
          const { default: App } = await import('../layout')
          return {
            element: <App />
          }
        },
        children: []
      }
    ],
  }
]

export default appRoutes
