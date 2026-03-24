// Core
import { QueryClient } from '@tanstack/react-query'
import { isAxiosError, HttpStatusCode } from 'axios'

// App
import router from '@/router'
import { QueryDashboardData } from '@/api/types/base'
import { BASE_PATHS } from '@/constants/path'
import { useAuthStore, useProfileStore } from '@/stores'

// Constants
const RETRY_COUNT = 3

// Utils
// Handle delay value
const handleDelayRetry = (failureCount: number) => failureCount * 1000 + Math.random() * 1000

// Handle retry
const handleRetry = (failureCount: number, error: Error) => {
  // Check retry count and is axios error
  if (failureCount > RETRY_COUNT || !isAxiosError<QueryDashboardData>(error)) {
    return false
  }

  // Expired token error
  if (error.response?.status === HttpStatusCode.Unauthorized) {
    useAuthStore.getState().resetStore()
    useProfileStore.getState().resetStore()

    router.navigate(BASE_PATHS.auth.signIn.path)
    return false
  }

  // Denied permission error
  if (error.response?.status === HttpStatusCode.Forbidden) {
    return false
  }

  return error.response?.status === HttpStatusCode.InternalServerError ? false : true
}

// Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
      placeholderData: (previousData: unknown) => previousData,
      retry: handleRetry,
      retryDelay: handleDelayRetry
    },
    mutations: {
      retry: handleRetry,
      retryDelay: handleDelayRetry
    }
  }
})

export default queryClient
