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
          <Outlet />
        </div>
      <Toaster
        toastOptions={{
          classNames: {
            success: 'bg-transparent/50! backdrop-blur-2xl text-primary!'
          }
        }}
      />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App
