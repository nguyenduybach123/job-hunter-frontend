// Core
import { RouteObject } from 'react-router-dom'

// App routes
const mainRoutes: RouteObject = {
  path: '/main',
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
    }
  ]
}
  


export default mainRoutes
