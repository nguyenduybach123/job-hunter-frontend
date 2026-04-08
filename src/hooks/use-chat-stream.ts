import { useState, useCallback, useRef } from 'react'
import type { AgentControllerChatBodyMessagesItem } from '@/api/models'
import baseConfig from '@/configs/base'

export interface ToolData {
  name: string
  data?: any
}

export type ChatMessage = AgentControllerChatBodyMessagesItem & {
  id: string
  timestamp: number
  toolResults: ToolData[]
  streamEvents?: StreamEvent[]
}

export type StreamEvent = {
  type: 'status' | 'tool_call' | 'tool_result' | 'text' | 'error' | 'done'
  content: string
  tool?: ToolData['name']
  data?: ToolData['data']
}

export type ChatStatus = 'idle' | 'streaming' | 'error'

export interface AgentStream {
  messages: ChatMessage[]
  status: ChatStatus
  currentAssistantMessage: string
  streamingEvents: StreamEvent[]
  sendMessage: (content: string) => Promise<void>
  cancelStream: () => void
  clearMessages: () => void
}

export const useChatStream = (userId: string = 'demo-user'): AgentStream => {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [status, setStatus] = useState<ChatStatus>('idle')
  const [currentAssistantMessage, setCurrentAssistantMessage] = useState<string>('')
  const [streamingEvents, setStreamingEvents] = useState<StreamEvent[]>([])
  const [toolResults, setToolResults] = useState<ToolData[]>([])
  const abortControllerRef = useRef<AbortController | null>(null)

  // Methods
  const handleToolData = useCallback((event: StreamEvent): ToolData | undefined => {
    console.log('Handling tool data event:', event)
    if (event.type === 'tool_result') {
      return {
        name: event.tool || 'unknown_tool',
        data: event.data
      }
    }
    return undefined
  }, [])

  console.log('useChatStream state:', toolResults)
  const handleSendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || status === 'streaming') return

      // Add user message
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content,
        toolResults: [],
        timestamp: Date.now()
      }

      setMessages((prev) => [...prev, userMessage])
      setStatus('streaming')
      setCurrentAssistantMessage('')
      setStreamingEvents([])

      // Create abort controller for this request
      abortControllerRef.current = new AbortController()

      try {
        const apiMessages = [...messages, userMessage].map((msg) => ({
          role: msg.role,
          content: msg.content
        }))

        const response = await fetch(`${baseConfig.backendCoreDomain}/api/agent/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            messages: apiMessages,
            userId
          }),
          signal: abortControllerRef.current.signal
        })

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }

        const reader = response.body?.getReader()
        if (!reader) {
          throw new Error('Response body is not readable')
        }

        const decoder = new TextDecoder()
        let assistantMessage = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6)) as StreamEvent

                switch (data.type) {
                  case 'status':
                    setStreamingEvents((prev) => [...prev, data])
                    break
                  case 'tool_call':
                  case 'tool_result':
                    const toolData = handleToolData(data)
                    if (toolData) {
                      setToolResults((prev) => [...prev, toolData])
                    }
                    setStreamingEvents((prev) => [...prev, data])
                    break
                  case 'text':
                    assistantMessage += data.content
                    setCurrentAssistantMessage(assistantMessage)
                    break
                  case 'error':
                  case 'done':
                    if (data.type === 'error') {
                      setStatus('error')
                      assistantMessage += `[Error]: ${data.content}`
                      setStreamingEvents((prev) => [...prev, data])
                    }

                    const assistantMsg: ChatMessage = {
                      id: `assistant-${Date.now()}`,
                      role: 'assistant',
                      content: assistantMessage,
                      streamEvents: streamingEvents,
                      toolResults: toolResults,
                      timestamp: Date.now()
                    }
                    setMessages((prev) => [...prev, assistantMsg])
                    break
                  default:
                    console.warn('Unknown stream event type:', data.type)
                }
              } catch (e) {
                console.error('Parse error:', e)
              }
            }
          }
        }

        setStatus('idle')
        setCurrentAssistantMessage('')
        setStreamingEvents([])
        setToolResults([])
      } catch (error) {
        if ((error as Error).name === 'AbortError') {
          console.log('Request aborted')
        } else {
          console.error('Chat error:', error)
          setStatus('error')
          setStreamingEvents((prev) => [
            ...prev,
            {
              type: 'error',
              content: error instanceof Error ? error.message : 'Unknown error'
            }
          ])
        }
      }
    },
    [messages, status, userId]
  )

  const cancelStream = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
    }
    setStatus('idle')
    setCurrentAssistantMessage('')
    setStreamingEvents([])
  }, [])

  const clearMessages = useCallback(() => {
    setMessages([])
    setCurrentAssistantMessage('')
    setStreamingEvents([])
    setStatus('idle')
  }, [])

  return {
    messages,
    status,
    currentAssistantMessage,
    streamingEvents,
    sendMessage: handleSendMessage,
    cancelStream,
    clearMessages
  }
}
