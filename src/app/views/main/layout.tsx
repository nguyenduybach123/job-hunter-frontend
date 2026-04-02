
import Image from "@/components/ui/image"
import { Outlet, useLocation, useNavigate } from "react-router-dom"
import { FC } from "react"
import { Sidebar } from "./components"
import { Bot, Mail, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

const MainLayout: FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/agent', label: 'Agent Chat', icon: Bot },
    { path: '/drafts', label: 'Email Drafts', icon: Mail },
  ]

  return (
    <div className="flex h-screen w-full">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex flex-1 flex-col bg-background">
        {/* Top Nav */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo" className="object-cover size-8" />
            <h1 className="text-lg font-bold tracking-tight text-foreground">
              Job Hunter
            </h1>
          </div>
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path
              const Icon = item.icon
              return (
                <Button
                  key={item.path}
                  variant={isActive ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => navigate(item.path)}
                  className={`text-xs gap-1.5 ${isActive ? 'font-semibold' : 'text-muted-foreground'}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </Button>
              )
            })}
          </nav>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto px-4 md:px-6 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default MainLayout