// Core
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

// App
import queryClient from '../configs/query-client'
import { Outlet } from 'react-router'
import { Toaster } from '@/components/ui/sonner'


const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className='min-h-dvh w-screen max-w-full'>
        App Layout
        <Outlet />
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
          },
        }}
          
      />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App
