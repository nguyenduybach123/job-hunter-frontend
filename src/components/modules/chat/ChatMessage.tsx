'use client'

import { motion } from 'motion/react'
import { cn } from '@/utils/ui'
import type { ChatMessage as ChatMessageType } from '@/hooks'

type ChatMessageProps = {
  message: ChatMessageType
  isStreaming?: boolean
}

export const ChatMessage = ({ message, isStreaming = false }: ChatMessageProps) => {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('mb-4 flex', isUser && 'justify-end')}
    >
      <div
        className={cn(
          'max-w-[70%] rounded-2xl px-4 py-3 text-sm',
          isUser
            ? 'rounded-br-sm bg-linear-to-br from-[#667eea] to-[#764ba2] text-white'
            : 'bg-card rounded-bl-sm shadow-sm'
        )}
      >
        {message.content}
        {isStreaming && <span className='ml-1 inline-block animate-pulse'>▊</span>}
      </div>
    </motion.div>
  )
}
