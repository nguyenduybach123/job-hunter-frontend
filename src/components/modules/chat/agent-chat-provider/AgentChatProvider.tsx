import { assign } from 'lodash-es'
import { useChatStream } from '@/hooks'
import { AGENT_CHAT_CONTEXT } from './lib/constant'
import { FC, HTMLAttributes, useMemo } from 'react'
import { AgentChatContent, AgentChatHeader, AgentChatMessageBot, AgentChatPrompt } from './components'
import { cn } from '@/utils/ui'

interface Props extends HTMLAttributes<HTMLDivElement> {}

const AgentChatProvider: FC<Props> = ({ children, className, ...restProps }) => {
  // Hooks
  const userId = 'demo-user-id'
  const agentStream = useChatStream(userId)

  // Memos
  const hasContent = Boolean(agentStream.messages.length) || Boolean(agentStream.currentAssistantMessage)

  const contextValues = useMemo(
    () => ({
      userId,
      hasContent,
      agentStream
    }),
    [userId, hasContent, agentStream]
  )

  return (
    <AGENT_CHAT_CONTEXT.Provider value={contextValues}>
      <div className={cn('relative container mx-auto flex max-w-64 flex-col md:max-w-187', className)} {...restProps}>
        {children}
      </div>
    </AGENT_CHAT_CONTEXT.Provider>
  )
}

export default assign(AgentChatProvider, {
  Header: AgentChatHeader,
  Content: AgentChatContent,
  Prompt: AgentChatPrompt,
  MessageBot: AgentChatMessageBot
})
