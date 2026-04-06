import { FC, HTMLAttributes } from 'react'
import { useAgentChatProvider } from '../../lib/hooks'
import { cn } from '@/utils/ui'

interface Props extends HTMLAttributes<HTMLDivElement> {}

const AgentChatHeader: FC<Props> = (props) => {
  // Props
  const { children, className, ...restProps } = props

  // Hooks
  const { hasContent } = useAgentChatProvider()

  return (
    <div className={cn('flex items-center justify-center', hasContent && 'hidden', className)} {...restProps}>
      {children}
    </div>
  )
}

export default AgentChatHeader
