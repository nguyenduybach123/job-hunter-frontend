import { assign } from 'lodash-es'
import { useChatStream } from '@/hooks'
import { AGENT_CHAT_CONTEXT } from './lib/constant'
import { FC, HTMLAttributes, useMemo } from 'react'
import { AgentChatContent, AgentChatHeader, AgentChatPrompt } from './components'

interface Props extends HTMLAttributes<HTMLDivElement> {}

const AgentChatProvider: FC<Props> = ({ children, ...restProps }) => {
  // Hooks
  const userId = 'user-demo-id'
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
      <div {...restProps}>{children}</div>
    </AGENT_CHAT_CONTEXT.Provider>
  )
}

export default assign(AgentChatProvider, {
  Header: AgentChatHeader,
  Content: AgentChatContent,
  Prompt: AgentChatPrompt
})
