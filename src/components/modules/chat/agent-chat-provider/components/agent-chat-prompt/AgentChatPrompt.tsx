import { cn } from '@/utils/ui'
import { FC, HTMLAttributes } from 'react'
import { useAgentChatProvider } from '../../lib/hooks'

interface Props extends HTMLAttributes<HTMLDivElement> {}

const AgentChatPrompt: FC<Props> = (props) => {
  // Props
  const { children, className, ...restProps } = props

  return (
    <div className={cn('relative container max-w-64 md:max-w-187', className)} {...restProps}>
      {children}
    </div>
  )
}

export default AgentChatPrompt
