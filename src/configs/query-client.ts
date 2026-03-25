// Core
import { QueryClient } from '@tanstack/react-query'

// Utils
// Handle delay value
const handleDelayRetry = (failureCount: number) => failureCount * 1000 + Math.random() * 1000



// Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
      placeholderData: (previousData: unknown) => previousData,
      retryDelay: handleDelayRetry
    },
    mutations: {
      retryDelay: handleDelayRetry
    }
  }
})

export default queryClient
