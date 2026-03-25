// Core
import { RouteObject } from 'react-router-dom'

// App
import { ROUTE_PATHS } from '@/constants/path'
import mainRoutes from '../views/main/lib/routes'

// App routes
const appRoutes: RouteObject[] = [
  // App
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
        children: [mainRoutes]
      }
    ],
  }
]

export default appRoutes
