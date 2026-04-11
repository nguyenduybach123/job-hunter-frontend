// Core
import { ROUTE_PATHS } from '@/constants/path'
import { RouteObject } from 'react-router-dom'

// App routes
const jobRoutes: RouteObject = {
  path: 'jobs',
  lazy: async () => {
    const { default: Jobs } = await import('../layout')
    return {
      element: <Jobs />
    }
  },
  children: [
    {
      index: true,
      lazy: async () => {
        const { default: JobList } = await import('../views/job-list/page')
        return {
          element: <JobList />
        }
      }
    },
    {
      path: 'jobs/:id',
      lazy: async () => {
        const { default: JobDetail } = await import('../views/job-detail/page')
        return {
          element: <JobDetail />
        }
      }
    }
  ]
}

export default jobRoutes
