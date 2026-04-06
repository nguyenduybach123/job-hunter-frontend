'use client'

import { motion } from 'motion/react'
import type { StreamEvent as StreamEventType } from '@/hooks'
import { Wrench, CheckCircle2, AlertCircle } from 'lucide-react'
import { cn } from '@/utils/ui'

type StreamEventProps = {
  event: StreamEventType
}

export const StreamEvent = ({ event }: StreamEventProps) => {
  const getIcon = () => {
    switch (event.type) {
      case 'tool_call':
        return <Wrench className='size-3.5' data-icon='inline-start' />
      case 'tool_result':
        return <CheckCircle2 className='size-3.5' data-icon='inline-start' />
      case 'error':
        return <AlertCircle className='size-3.5' data-icon='inline-start' />
      default:
        return null
    }
  }

  const getBgColor = () => {
    switch (event.type) {
      case 'tool_call':
        return 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300'
      case 'tool_result':
        return 'bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300'
      case 'status':
        return 'bg-muted/50 text-muted-foreground'
      case 'error':
        return 'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300'
      default:
        return 'bg-muted/50 text-muted-foreground'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className='mb-3 flex justify-center'
    >
      <div className={cn('flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium', getBgColor())}>
        {getIcon()}
        <span className='italic'>{event.content}</span>
      </div>
    </motion.div>
  )
}
