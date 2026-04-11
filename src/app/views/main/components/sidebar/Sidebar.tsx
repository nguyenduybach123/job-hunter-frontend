import { FC, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Clock,
  Compass,
  Grid3x3,
  TrendingUp,
  MoreHorizontal,
  Bell,
  ArrowUpFromDot,
  Plus,
  Pin,
  Target,
  Star,
  LayoutGrid,
  FolderClosed,
  BarChart3,
  Search,
  Users,
  Bitcoin,
  MoreVertical,
  Calendar,
  Mail,
  ChartColumnBigIcon,
  HistoryIcon,
  MailIcon,
  RadarIcon
} from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import Image from '@/components/ui/image'
import { useNavigate } from 'react-router'

const historyItems = [
  'How to build a modern web app',
  'Best practices for React hooks',
  'Understanding TypeScript generics',
  'Next.js 15 new features',
  'Tailwind CSS design patterns',
  'API integration strategies',
  'Database optimization tips',
  'Authentication implementation guide',
  'State management solutions',
  'Performance optimization techniques',
  'Responsive design approaches',
  'SEO best practices 2026',
  'Component composition patterns',
  'Error handling in async code',
  'Testing strategies for frontend',
  'Deployment workflows explained',
  'Git branching strategies',
  'Code review best practices',
  'Documentation writing tips',
  'Debugging techniques advanced'
]

const Sidebar: FC = () => {
  const [openPanel, setOpenPanel] = useState<string | null>(null)
  const [pinnedPanel, setPinnedPanel] = useState<string | null>(null)
  const navigate = useNavigate()

  const handlePanelChange = (panel: string) => {
    setOpenPanel(panel)
  }

  const handlePinToggle = (panel: string) => {
    if (pinnedPanel === panel) {
      setPinnedPanel(null)
      setOpenPanel(null)
    } else {
      setPinnedPanel(panel)
      setOpenPanel(panel)
    }
  }

  const isExpandPanel =
    openPanel && openPanel !== 'mail' && openPanel !== 'statistic' && openPanel !== 'history' && openPanel !== 'radar'

  return (
    <div
      className={`border-border bg-background relative z-50 flex h-screen border-r py-4 transition-all duration-300 ease-in-out ${
        isExpandPanel ? 'w-[280px]' : 'w-16'
      }`}
      onMouseLeave={() => {
        if (!pinnedPanel) {
          setOpenPanel(null)
        }
      }}
    >
      <div className='flex h-full w-16 shrink-0 flex-col items-center'>
        {/* Logo */}
        <div className='mb-8 flex h-8 w-8 items-center justify-center'>
          <Image src='/logo.png' alt='Logo' className='size-36 object-contain' />
        </div>

        <nav className='flex flex-1 flex-col gap-1'>
          <div className='relative mb-2'>
            <Button
              variant='ghost'
              onClick={() => navigate('')}
              onMouseEnter={() => handlePanelChange('statistic')}
              className={`mx-auto h-10 w-10 shrink-0 transition-colors ${
                openPanel === 'statistic'
                  ? 'text-foreground bg-accent'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <ChartColumnBigIcon className='h-5 w-5' />
            </Button>
            <div className='text-muted-foreground mt-1 text-center text-[9px] font-medium'>Statistic</div>
          </div>

          <div className='relative mb-2'>
            <Button
              variant='ghost'
              onClick={() => navigate('history')}
              onMouseEnter={() => handlePanelChange('history')}
              className={`mx-auto h-10 w-10 shrink-0 transition-colors ${
                openPanel === 'history'
                  ? 'text-foreground bg-accent'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <HistoryIcon className='h-5 w-5' />
            </Button>
            <div className='text-muted-foreground mt-1 text-center text-[9px] font-medium'>History</div>
          </div>

          <div className='relative mb-2'>
            <Button
              variant='ghost'
              onClick={() => navigate('/mail')}
              onMouseEnter={() => handlePanelChange('mail')}
              className={`mx-auto h-10 w-10 shrink-0 transition-colors ${
                openPanel === 'mail'
                  ? 'text-foreground bg-accent'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <MailIcon className='h-5 w-5' />
            </Button>
            <div className='text-muted-foreground mt-1 text-center text-[9px] font-medium'>Mail</div>
          </div>

          <div className='relative mb-2'>
            <Button
              variant='ghost'
              onClick={() => navigate('/radar')}
              onMouseEnter={() => handlePanelChange('radar')}
              className={`mx-auto h-10 w-10 shrink-0 transition-colors ${
                openPanel === 'radar'
                  ? 'text-foreground bg-accent'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <RadarIcon className='h-5 w-5' />
            </Button>
            <div className='text-muted-foreground mt-1 text-center text-[9px] font-medium'>Radar</div>
          </div>

          <div className='relative mb-2'>
            <Button
              variant='ghost'
              onClick={() => navigate('/jobs')}
              onMouseEnter={() => handlePanelChange('jobs')}
              className={`mx-auto h-10 w-10 shrink-0 transition-colors ${
                openPanel === 'jobs'
                  ? 'text-foreground bg-accent'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <RadarIcon className='h-5 w-5' />
            </Button>
            <div className='text-muted-foreground mt-1 text-center text-[9px] font-medium'>Jobs</div>
          </div>
          {/* 
          <div className='relative mb-2'>
            <Button
              variant='ghost'
              onMouseEnter={() => handlePanelChange('finance')}
              className={`mx-auto h-10 w-10 shrink-0 transition-colors ${
                openPanel === 'finance'
                  ? 'text-foreground bg-accent'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <TrendingUp className='h-5 w-5' />
            </Button>
            <div className='text-muted-foreground mt-1 text-center text-[9px] font-medium'>Finance</div>
          </div>

          <div className='relative mb-2'>
            <Button
              variant='ghost'
              onMouseEnter={() => handlePanelChange('more')}
              className={`mx-auto h-10 w-10 shrink-0 transition-colors ${
                openPanel === 'more'
                  ? 'text-foreground bg-accent'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <MoreHorizontal className='h-5 w-5' />
            </Button>
            <div className='text-muted-foreground mt-1 text-center text-[9px] font-medium'>More</div>
          </div>

          <div className='relative mb-2'>
            <Button
              variant='ghost'
              onMouseEnter={() => handlePanelChange('notifications')}
              className={`h-10 w-10 shrink-0 transition-colors ${
                openPanel === 'notifications'
                  ? 'text-foreground bg-accent'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <Bell className='h-5 w-5 shrink-0' />
            </Button>
          </div> */}
        </nav>

        {/* <div className="flex flex-col gap-1 pt-4 items-center">
          <Button
            variant="ghost"
            onClick={() => setShowAccountMenu(!showAccountMenu)}
            className="h-10 w-10 shrink-0 text-muted-foreground hover:text-foreground hover:bg-accent p-0"
          >
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full overflow-visible ring-2 ring-primary/60">
              <div className="h-9 w-9 rounded-full overflow-hidden">
                <Image
                  src="/images/user-avatar.jpg"
                  alt="Profile"
                  width={36}
                  height={36}
                  className="object-cover"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 text-[7px] font-bold bg-primary text-primary-foreground px-1 py-0.5 rounded">
                pro
              </span>
            </div>
          </Button>
          <div className="text-[9px] text-muted-foreground text-center font-medium">Account</div>

          <Button
            variant="ghost"
            onClick={() => setShowUpgradeModal(true)}
            className="h-10 w-10 shrink-0 text-muted-foreground hover:text-foreground hover:bg-accent"
          >
            <ArrowUpFromDot className="h-5 w-5 shrink-0" />
          </Button>
          <div className="text-[9px] text-muted-foreground text-center font-medium">Upgrade</div>
        </div> */}
      </div>

      {isExpandPanel && (
        <div key={openPanel} className='bg-background border-border w-[216px] border-r'>
          {openPanel === 'history' && (
            <div className='animate-in fade-in flex h-full flex-col duration-300'>
              <div className='flex items-center justify-between px-3 py-2.5'>
                <h2 className='text-sm font-semibold'>History</h2>
                <Button
                  variant='ghost'
                  size='icon'
                  className={`h-6 w-6 transition-colors ${pinnedPanel === 'history' ? 'text-primary' : ''}`}
                  onClick={() => handlePinToggle('history')}
                >
                  <Pin className={`h-3.5 w-3.5 transition-transform ${pinnedPanel === 'history' ? 'rotate-45' : ''}`} />
                </Button>
              </div>
              <div className='px-3 py-1.5'>
                <h3 className='text-muted-foreground text-[11px] font-medium'>Recent</h3>
              </div>
              <ScrollArea className='flex-1 px-1.5'>
                <div className='space-y-0 px-2 pb-2'>
                  {historyItems.map((item, index) => (
                    <button
                      key={index}
                      className='group text-foreground hover:bg-accent relative w-full rounded px-2 py-1.5 text-left text-[13px] leading-tight transition-all duration-200'
                    >
                      <span className='block truncate pr-4'>{item}</span>
                      <span className='from-background via-background group-hover:from-accent group-hover:via-accent pointer-events-none absolute top-1.5 right-2 bottom-1.5 w-8 bg-gradient-to-l to-transparent transition-colors duration-200' />
                    </button>
                  ))}
                </div>
              </ScrollArea>
              <div className='px-3 py-2'>
                <button className='text-primary text-xs hover:underline'>View All</button>
              </div>
            </div>
          )}

          {openPanel === 'discover' && (
            <div className='animate-in fade-in flex h-full flex-col duration-300'>
              <div className='flex items-center justify-between px-3 py-2.5'>
                <h2 className='text-sm font-semibold'>Discover</h2>
                <Button
                  variant='ghost'
                  size='icon'
                  className={`h-6 w-6 transition-colors ${pinnedPanel === 'discover' ? 'text-primary' : ''}`}
                  onClick={() => handlePinToggle('discover')}
                >
                  <Pin
                    className={`h-3.5 w-3.5 transition-transform ${pinnedPanel === 'discover' ? 'rotate-45' : ''}`}
                  />
                </Button>
              </div>
              <div className='p-1.5'>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Target className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>For You</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Star className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Top</span>
                </button>
              </div>
            </div>
          )}

          {openPanel === 'spaces' && (
            <div className='animate-in fade-in flex h-full flex-col duration-300'>
              <div className='flex items-center justify-between px-3 py-2.5'>
                <h2 className='text-sm font-semibold'>Spaces</h2>
                <Button
                  variant='ghost'
                  size='icon'
                  className={`h-6 w-6 transition-colors ${pinnedPanel === 'spaces' ? 'text-primary' : ''}`}
                  onClick={() => handlePinToggle('spaces')}
                >
                  <Pin className={`h-3.5 w-3.5 transition-transform ${pinnedPanel === 'spaces' ? 'rotate-45' : ''}`} />
                </Button>
              </div>
              <div className='p-1.5'>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <LayoutGrid className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Templates</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Plus className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Create new Space</span>
                </button>
              </div>
              <div className='px-1.5 pb-1.5'>
                <div className='flex items-center justify-between px-2.5 py-1.5'>
                  <h3 className='text-muted-foreground text-[11px] font-medium'>Private</h3>
                  <Button variant='ghost' size='icon' className='h-5 w-5'>
                    <Plus className='h-3 w-3' />
                  </Button>
                </div>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <FolderClosed className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>My Space</span>
                </button>
              </div>
            </div>
          )}

          {openPanel === 'finance' && (
            <div className='animate-in fade-in flex h-full flex-col duration-300'>
              <div className='flex items-center justify-between px-3 py-2.5'>
                <h2 className='text-sm font-semibold'>Finance</h2>
                <Button
                  variant='ghost'
                  size='icon'
                  className={`h-6 w-6 transition-colors ${pinnedPanel === 'finance' ? 'text-primary' : ''}`}
                  onClick={() => handlePinToggle('finance')}
                >
                  <Pin className={`h-3.5 w-3.5 transition-transform ${pinnedPanel === 'finance' ? 'rotate-45' : ''}`} />
                </Button>
              </div>
              <div className='p-1.5'>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <span className='shrink-0 text-base'>🇺🇸</span>
                  <span className='font-normal'>US Markets</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Bitcoin className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Crypto</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <BarChart3 className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Earnings</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <TrendingUp className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Predictions</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Search className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Screener</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Users className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Politicians</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Star className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Watchlist</span>
                </button>
              </div>
              <div className='px-3 py-1.5'>
                <h3 className='text-muted-foreground text-[11px] font-medium'>Get started</h3>
              </div>
              <div className='p-1.5'>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Search className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Stock analysis</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Search className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Stock comparison</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Search className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Crypto price</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Search className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Currency conversion</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Search className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Market news</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Search className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Explainer</span>
                </button>
              </div>
            </div>
          )}

          {openPanel === 'more' && (
            <div className='animate-in fade-in flex h-full flex-col duration-300'>
              <div className='p-1.5 pt-3'>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Compass className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Discover</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <Grid3x3 className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Spaces</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <TrendingUp className='h-4 w-4 shrink-0' />
                  <span className='font-normal'>Finance</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <span className='shrink-0 text-base'>✈️</span>
                  <span className='font-normal'>Travel</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <span className='shrink-0 text-base'>📚</span>
                  <span className='font-normal'>Academic</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <span className='shrink-0 text-base'>🏆</span>
                  <span className='font-normal'>Sports</span>
                </button>
                <button className='hover:bg-accent flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <span className='shrink-0 text-base'>🎯</span>
                  <span className='font-normal'>Patents</span>
                </button>
              </div>
              <div className='mt-auto px-1.5 pt-2 pb-3'>
                <button className='text-muted-foreground hover:text-foreground hover:bg-accent group flex w-full items-center justify-between rounded px-2.5 py-2 text-[13px] transition-colors'>
                  <span className='font-normal'>Customize Sidebar</span>
                  <span className='text-base transition-transform group-hover:translate-x-0.5'>→</span>
                </button>
              </div>
            </div>
          )}

          {openPanel === 'notifications' && (
            <div className='animate-in fade-in flex h-full flex-col duration-300'>
              <div className='flex items-center justify-between px-3 py-2.5'>
                <h2 className='text-sm font-semibold'>Notifications</h2>
                <div className='flex items-center gap-1'>
                  <Button variant='ghost' size='icon' className='h-6 w-6'>
                    <MoreVertical className='h-3.5 w-3.5' />
                  </Button>
                  <Button variant='ghost' size='icon' className='h-6 w-6'>
                    <Calendar className='h-3.5 w-3.5' />
                  </Button>
                </div>
              </div>
              <div className='flex flex-1 flex-col items-center justify-center px-6 py-12'>
                <div className='bg-muted/50 mb-4 flex h-14 w-14 items-center justify-center rounded-xl'>
                  <Mail className='text-muted-foreground h-7 w-7' />
                </div>
                <p className='text-muted-foreground text-center text-sm'>Your notifications will appear here</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Sidebar
