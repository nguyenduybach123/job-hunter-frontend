import { FC, HTMLAttributes, ReactNode, useEffect, useMemo, useRef } from 'react'
import { useAgentChatProvider } from '../../lib/hooks'
import { ChatMessage } from '@/hooks'
import { Button } from '@/components/ui/button'
import { ArrowDownIcon } from 'lucide-react'
import { cn } from '@/utils/ui'
import { AnimatePresence } from 'motion/react'

interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  children: (messages: ChatMessage[]) => ReactNode
}

const AgentChatContent: FC<Props> = (props) => {
  // Props
  const { children, className, ...restProps } = props

  // Hooks
  const { agentStream, hasContent } = useAgentChatProvider()
  const contentRef = useRef<HTMLDivElement>(null)

  // Memos
  const { messages, currentAssistantMessage, streamingEvents } = useMemo(
    () => ({
      messages: agentStream.messages,
      currentAssistantMessage: agentStream.currentAssistantMessage,
      streamingEvents: agentStream.streamingEvents
    }),
    [agentStream]
  )

  const hasEndOfContent = useMemo(
    () => (contentRef.current ? contentRef.current.scrollHeight > contentRef.current.clientHeight : false),
    [messages, currentAssistantMessage, streamingEvents]
  )

  // Effects
  useEffect(() => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, currentAssistantMessage, streamingEvents])

  return (
    <div
      ref={contentRef}
      className={cn('relative container mx-auto max-w-64 flex-1 md:max-w-187', !hasContent && 'hidden', className)}
      {...restProps}
    >
      {children(messages)}
      <AnimatePresence mode='wait'>
        {hasEndOfContent && agentStream.status === 'idle' && (
          <Button variant={'ghost'} size={'icon'} className={'absolute right-4 bottom-4'}>
            <ArrowDownIcon className='size-4' />
          </Button>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AgentChatContent
