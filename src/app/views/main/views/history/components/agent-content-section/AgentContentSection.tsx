import { ChatMessage } from '@/hooks'
import { FC } from 'react'

type Props = {
  messages: ChatMessage[]
}

const AgentContentSection: FC<Props> = (props) => {
  // Props
  const { messages: messageList } = props

  return (
    <section className='flex-1'>
      <div className='h-full overflow-y-auto px-4 py-6'>
        {messageList.map((message, index) => (
          <div key={index} className='mb-4 flex justify-end'>
            <div className='max-w-[70%] rounded-2xl rounded-br-sm px-4 py-3 text-sm text-white'>{message.content}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AgentContentSection
