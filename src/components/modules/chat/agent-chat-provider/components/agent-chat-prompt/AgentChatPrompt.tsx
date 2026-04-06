import { cn } from '@/utils/ui'
import { FC, HTMLAttributes } from 'react'
import { useAgentChatProvider } from '../../lib/hooks'

interface Props extends HTMLAttributes<HTMLDivElement> {}

const AgentChatPrompt: FC<Props> = (props) => {
  // Props
  const { children, className, ...restProps } = props

  // Hooks
  const { hasContent } = useAgentChatProvider()

  return (
    <div
      className={cn(
        'relative container max-w-64 md:max-w-187',
        hasContent && 'fixed bottom-4 left-1/2 -translate-x-1/2',
        className
      )}
      {...restProps}
    >
      {children}
    </div>
  )
}

export default AgentChatPrompt
