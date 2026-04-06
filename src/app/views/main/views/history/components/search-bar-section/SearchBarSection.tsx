'use client'

import { useState, useRef, Fragment } from 'react'
import { useAgentChatProvider } from '@/components/modules/chat/agent-chat-provider/lib/hooks'
import { Button } from '@/components/ui/button'
import { Search, Radar } from 'lucide-react'

const suggestions = ['test', 'test internet speed', 'test my speed', 'testament', 'test my internet speed']

type Mode = 'search' | 'deep-research' | 'create'

const modeTooltips = {
  search: {
    title: 'Search',
    description: 'Get fast answers to everyday questions',
    proEnabled: true,
    proDescription: 'Advanced search with 10x the sources; powered by top models',
    footer: 'Unlimited access for subscribers'
  },
  'deep-research': {
    title: 'Deep research',
    description: 'Create in-depth reports with more sources, charts, and advanced reasoning',
    proEnabled: true,
    proDescription: 'In-depth reports with more sources, charts, and advanced reasoning',
    footer: 'Extended access for subscribers'
  },
  create: {
    title: 'Create files and apps',
    description: 'Turn your ideas into docs, slides, dashboards, and more',
    badge: 'New',
    proEnabled: true,
    proDescription: 'Turn your ideas into completed docs, slides, dashboards, and more',
    footer: '48 queries remaining this month'
  }
}

const SearchBarSection = () => {
  // States
  const [query, setQuery] = useState<string>('')
  const [isFocused, setIsFocused] = useState<boolean>(false)
  const [tooltipOffset, setTooltipOffset] = useState<number>(0)
  const [activeMode, setActiveMode] = useState<Mode>('search')
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false)
  const [hoveredMode, setHoveredMode] = useState<Mode | null>(null)

  // Agent chat context
  const { agentStream, hasContent } = useAgentChatProvider()
  const { messages, status, currentAssistantMessage, streamingEvents, sendMessage } = agentStream

  const buttonRefs = useRef<{ [key in Mode]?: HTMLButtonElement }>({})
  // Mutations
  const handleMouseEnter = (mode: Mode) => {
    setHoveredMode(mode)
    const button = buttonRefs.current[mode]
    if (button) {
      const buttonRect = button.getBoundingClientRect()
      const containerRect = button.closest('.relative')?.getBoundingClientRect()
      if (containerRect) {
        const buttonCenter = buttonRect.left + buttonRect.width / 2 - containerRect.left
        setTooltipOffset(buttonCenter)
      }
    }
  }

  // Gửi tin nhắn như ChatContainer
  const handleSearch = async () => {
    if (!query.trim() || status === 'streaming') return
    await sendMessage(query)
    setQuery('')
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSearch()
    }
  }

  return (
    <div className='relative mx-auto mt-6 w-full max-w-4xl'>
      <div
        className={`animate-in fade-in slide-in-from-bottom-4 border-2 bg-white shadow-[0_4px_20px_rgb(0,0,0,0.03)] transition-all duration-500 hover:shadow-[0_4px_30px_rgb(0,0,0,0.06)] ${
          isFocused ? 'border--500/50 ring--500/20 ring-1' : 'border--500/20 hover:border--500/30'
        }`}
      >
        {/* Input */}
        <div className='px-4 py-3 md:px-5 md:py-3.5'>
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setShowSuggestions(e.target.value.length > 0)
            }}
            onFocus={() => {
              setIsFocused(true)
              if (query.length > 0) setShowSuggestions(true)
            }}
            onBlur={() => {
              setIsFocused(false)
              setTimeout(() => setShowSuggestions(false), 150)
            }}
            onKeyPress={handleKeyPress}
            placeholder='Ask anything...'
            className='text-foreground placeholder:text-muted-foreground/60 w-full border-0 bg-transparent text-[14px] focus:outline-none md:text-[15px]'
          />
        </div>
        <div className='flex items-center justify-between gap-2 px-2 py-2 md:px-2.5'>
          <div className='bg/30 relative flex items-center gap-0.5 p-0.5'>
            <Button
              ref={(el) => {
                if (el) buttonRefs.current.search = el
              }}
              variant='ghost'
              size='icon'
              onMouseEnter={() => handleMouseEnter('search')}
              onMouseLeave={() => setHoveredMode(null)}
              onClick={() => setActiveMode('search')}
              className={`h-8 w-8 rounded-md transition-all duration-300 md:h-9 md:w-9 ${
                activeMode === 'search'
                  ? 'bg-background border--500/60 text--600 hover:border--500/70 hover:text--700 dark:text--500 border-2 shadow-sm'
                  : 'text-muted-foreground hover:bg/60 hover:text-foreground border-2 border-transparent'
              }`}
            >
              <Search className='h-4 w-4 md:h-[17px] md:w-[17px]' />
            </Button>
            <Button
              ref={(el) => {
                if (el) buttonRefs.current['deep-research'] = el
              }}
              variant='ghost'
              size='icon'
              onMouseEnter={() => handleMouseEnter('deep-research')}
              onMouseLeave={() => setHoveredMode(null)}
              onClick={() => setActiveMode('deep-research')}
              className={`h-8 w-8 rounded-md transition-all duration-300 md:h-9 md:w-9 ${
                activeMode === 'deep-research'
                  ? 'bg-background border--500/60 text--600 hover:border--500/70 hover:text--700 dark:text--500 border-2 shadow-sm'
                  : 'text-muted-foreground hover:bg/60 hover:text-foreground border-2 border-transparent'
              }`}
            >
              <Radar className='h-4 w-4 md:h-[17px] md:w-[17px]' />
            </Button>
          </div>
          <div className='flex items-center gap-0.5'>
            <Button
              size='icon'
              onClick={handleSearch}
              className='bg--600 hover:bg--700 h-8 w-8 shrink-0 text-black transition-all active:scale-95 md:h-9 md:w-9'
            >
              <svg
                className='h-3.5 w-3.5 md:h-4 md:w-4'
                viewBox='0 0 24 24'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <rect x='4' y='8' width='2' height='8' rx='1' fill='currentColor' />
                <rect x='8' y='4' width='2' height='16' rx='1' fill='currentColor' />
                <rect x='12' y='6' width='2' height='12' rx='1' fill='currentColor' />
                <rect x='16' y='10' width='2' height='4' rx='1' fill='currentColor' />
                <rect x='20' y='7' width='2' height='10' rx='1' fill='currentColor' />
              </svg>
            </Button>
          </div>
        </div>
        {showSuggestions && query && (
          <div className='animate-in fade-in slide-in-from-top-2 border-border/40 border-t duration-200'>
            {suggestions
              .filter((s) => s.toLowerCase().includes(query.toLowerCase()))
              .map((suggestion, index) => (
                <button
                  key={index}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    setQuery(suggestion)
                    setShowSuggestions(false)
                  }}
                  className='text-foreground hover:bg/50 flex w-full items-center gap-3 px-5 py-2.5 text-left text-[13px] transition-colors'
                >
                  <Search className='text-muted-foreground h-3.5 w-3.5' />
                  <span className='font-normal'>{suggestion}</span>
                </button>
              ))}
          </div>
        )}
      </div>
      {hoveredMode && (
        <div
          className='animate-in fade-in slide-in-from-top-2 border-border/50 absolute top-full mt-2 w-[340px] rounded-xl border bg-[#1a1a1a] p-3 text-white shadow-xl duration-200'
          style={{
            left: `${tooltipOffset}px`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className='flex items-start justify-between'>
            <div>
              <div className='mb-1 flex items-center gap-1.5'>
                <h3 className='text-sm font-semibold'>{modeTooltips[hoveredMode].title}</h3>
              </div>
              <p className='mb-2.5 text-[11px] leading-relaxed text-zinc-300'>
                {modeTooltips[hoveredMode].description}
              </p>
            </div>
          </div>
          <div className='border-t border-zinc-800 pt-2.5'>
            <div className='mb-1 flex items-center gap-1.5'>
              <span className='bg--600 rounded px-1.5 py-0.5 text-[9px] font-bold text-white'>pro</span>
              <div className='flex items-center gap-1'>
                <span className='text--400 text-[11px] font-medium'>Enabled</span>
                <svg className='text--400 h-3 w-3' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                </svg>
              </div>
            </div>
            <p className='mb-1.5 text-[11px] leading-relaxed text-zinc-300'>
              {modeTooltips[hoveredMode].proDescription}
            </p>
            <p className='text-[10px] text-zinc-500'>{modeTooltips[hoveredMode].footer}</p>
          </div>
          <div className='border-border/50 absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-t border-l bg-[#1a1a1a]' />
        </div>
      )}
    </div>
  )
}

export default SearchBarSection
