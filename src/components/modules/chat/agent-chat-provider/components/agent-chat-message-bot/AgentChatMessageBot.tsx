import { HTMLAttributes } from 'react'
import { ChatStepList } from './components'
import { LoaderCircleIcon } from 'lucide-react'
import { useAgentChatProvider } from '../../lib/hooks'

interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {}

const AgentChatMessageBot = (props: Props) => {
  // Props
  const { className, ...restProps } = props
  const { agentStream } = useAgentChatProvider()

  if (agentStream.status === 'idle') {
    return null
  }

  return (
    <div className={className} {...restProps}>
      <ChatStepList events={agentStream.streamingEvents} />
      {agentStream.status === 'streaming' && (
        <div className='text-muted-foreground mt-2 flex items-center text-sm'>
          <LoaderCircleIcon className='animate-spin' size={16} />
          <span className='ml-2'>Assistant is typing . . .</span>
        </div>
      )}
    </div>
  )
}

export default AgentChatMessageBot
