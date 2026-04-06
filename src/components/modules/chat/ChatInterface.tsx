'use client'

import { useEffect, useRef, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useChatStream } from '@/hooks'
import { ChatMessage, StreamEvent, TypingIndicator } from '@/components/modules/chat'
import { Send, Bot } from 'lucide-react'
import { motion } from 'motion/react'

type ChatInterfaceProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  userId?: string
}

export const ChatInterface = ({ open, onOpenChange, userId }: ChatInterfaceProps) => {
  const [inputValue, setInputValue] = useState('')
  const { messages, status, currentAssistantMessage, streamingEvents, sendMessage } = useChatStream(userId)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='flex max-h-[85vh] max-w-3xl flex-col gap-0 p-0'>
        <DialogHeader className='bg-linear-to-br from-[#667eea] to-[#764ba2] px-6 py-5 text-white'>
          <div className='flex items-center gap-3'>
            <div className='flex size-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm'>
              <Bot className='size-5' />
            </div>
            <div>
              <DialogTitle className='text-xl font-semibold text-white'>AI Job Agent</DialogTitle>
              <DialogDescription className='text-sm text-white/90'>
                Trợ lý tìm việc thông minh - Powered by LLaMA 3.3
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className='flex-1 px-6 py-4' ref={scrollAreaRef}>
          <div className='space-y-4'>
            {messages.length === 0 && (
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
                <p className='text-muted-foreground/70 mt-4 text-xs'>Hãy bắt đầu bằng cách nói "Tìm việc cho tôi"</p>
              </motion.div>
            )}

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

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        <div className='border-border flex items-center gap-3 border-t px-6 py-4'>
          <Input
            value={inputValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Nhập tin nhắn... (ví dụ: 'Tìm việc Backend Developer')"
            disabled={status === 'streaming'}
            className='flex-1'
          />
          <Button
            onClick={handleSend}
            disabled={status === 'streaming' || !inputValue.trim()}
            className='shrink-0 bg-linear-to-br from-[#667eea] to-[#764ba2] text-white transition-all hover:from-[#5568d3] hover:to-[#6a3f8f] active:scale-95'
          >
            <Send className='size-4' data-icon='inline-start' />
            {status === 'streaming' ? 'Đang gửi...' : 'Gửi'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
