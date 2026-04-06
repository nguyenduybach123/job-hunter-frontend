import { useContext } from 'react'
import { AGENT_CHAT_CONTEXT } from './constant'

export const useAgentChatProvider = () => {
  const context = useContext(AGENT_CHAT_CONTEXT)
  if (!context) {
    throw new Error('useAgentChatProvider must be used within an AgentChatProvider')
  }
  return context
}
