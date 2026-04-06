import { AgentStream } from '@/hooks/use-chat-stream'
import { createContext } from 'react'

export const AGENT_CHAT_CONTEXT = createContext<{
  userId: string
  hasContent: boolean
  agentStream: AgentStream
} | null>(null)
