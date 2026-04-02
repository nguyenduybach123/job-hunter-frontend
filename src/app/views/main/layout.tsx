
import Image from "@/components/ui/image"
import { Outlet } from "react-router-dom"
import { FC } from "react"
import { Sidebar } from "./components"

const MainLayout: FC = () => {

  return (
    <div className="flex h-screen w-full">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex flex-1 flex-col bg-background">
        <div className="flex min-h-screen flex-col items-center justify-center px-4 md:px-6 pt-16 md:pt-0">
          <div className="w-full max-w-3xl space-y-6 md:space-y-8">
            <header className="flex items-center justify-center">
              <div className="flex flex-col items-center">
                <Image src="/logo.png" alt="Logo"  className="object-cover size-28" />
                <h1 className="text-2xl font-bold tracking-tight">
                  Job Scanner Hunter
                </h1>
              </div>
            </header>
            <div className="container mx-auto">
              <Outlet />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default MainLayout