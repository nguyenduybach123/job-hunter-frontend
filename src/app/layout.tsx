// Core
import { Outlet } from 'react-router-dom'
import { ThemeProvider } from 'next-themes'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

// App
import i18n from '@/configs/i18n'
import '@/configs/animate-on-scroll'


const App = () => {
  console.log('language', i18n.language)

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationTopLoading />
      <ThemeProvider attribute='class'>
        <div className='min-h-dvh w-screen max-w-full'>
          <Outlet />
        </div>
      </ThemeProvider>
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
