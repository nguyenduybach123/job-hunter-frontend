'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useChatStream } from '@/hooks'
import { ChatMessage, StreamEvent, TypingIndicator } from '@/components/modules/chat'
import { Send, Bot, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

type ChatContainerProps = {
  initialQuery?: string
  userId?: string
  onClose?: () => void
}

export const ChatContainer = ({ initialQuery, userId, onClose }: ChatContainerProps) => {
  const [inputValue, setInputValue] = useState('')
  const { messages, status, currentAssistantMessage, streamingEvents, sendMessage } = useChatStream(userId)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Send initial query when component mounts
  useEffect(() => {
    if (initialQuery && messages.length === 0) {
      sendMessage(initialQuery)
    }
  }, [initialQuery, messages.length, sendMessage])

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, currentAssistantMessage, streamingEvents])

  const handleSend = async () => {
    if (!inputValue.trim() || status === 'streaming') return

    await sendMessage(inputValue)
    setInputValue('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className='bg-card border-border relative mx-auto mt-8 w-full max-w-5xl overflow-hidden rounded-3xl border shadow-2xl'
    >
      {/* Header */}
      <div className='flex items-center justify-between bg-linear-to-br from-[#667eea] to-[#764ba2] px-6 py-4 text-white'>
        <div className='flex items-center gap-3'>
          <div className='flex size-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm'>
            <Bot className='size-5' />
          </div>
          <div>
            <h2 className='text-lg font-semibold'>AI Job Agent</h2>
            <p className='text-xs text-white/90'>Trợ lý tìm việc thông minh</p>
          </div>
        </div>
        {onClose && (
          <Button variant='ghost' size='icon' onClick={onClose} className='size-8 text-white hover:bg-white/10'>
            <X className='size-4' />
          </Button>
        )}
      </div>

      {/* Messages Area */}
      <ScrollArea className='h-125 px-6 py-4'>
        <div className='space-y-4'>
          {messages.length === 0 && !currentAssistantMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className='text-muted-foreground flex flex-col items-center justify-center py-12 text-center'
            >
              <Bot className='mb-4 size-12 opacity-20' />
              <p className='text-sm'>Xin chào! Tôi là trợ lý AI tìm việc. Tôi có thể giúp bạn:</p>
              <div className='mt-4 flex flex-col gap-2 text-sm'>
                <div className='flex items-center gap-2'>
                  <span className='text-green-500'>✓</span>
                  <span>Tìm kiếm công việc phù hợp với CV</span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='text-green-500'>✓</span>
                  <span>Viết email ứng tuyển chuyên nghiệp</span>
                </div>
              </div>
            </motion.div>
          )}
          {/* 
          <AnimatePresence mode='popLayout'>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {streamingEvents.map((event, index) => (
              <StreamEvent key={`event-${index}`} event={event} />
            ))}

            {status === 'streaming' && currentAssistantMessage && (
              <ChatMessage
                message={{
                  id: 'streaming',
                  role: 'assistant',
                  content: currentAssistantMessage,
                  timestamp: Date.now()
                }}
                isStreaming
              />
            )}

            {status === 'streaming' && !currentAssistantMessage && <TypingIndicator />}
          </AnimatePresence> */}

          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
    </motion.div>
  )
}
