import { Outlet } from 'react-router-dom'
import { FC } from 'react'
import { Sidebar } from './components'
import { LightRays } from '@/components/ui/light-rays'

const MainLayout: FC = () => {
  return (
    <div className='flex min-h-screen w-full'>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className='bg-background flex flex-1 flex-col overflow-y-auto'>
        <div className='flex min-h-screen flex-col items-center justify-center px-4 pt-16 md:px-6 md:pt-0'>
          <LightRays />
          <div className='container mx-auto'>
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  )
}

export default MainLayout
