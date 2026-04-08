import { Timeline } from '@/components/common'
import { StreamEvent } from '@/hooks'
import { FC, useCallback } from 'react'

export interface Props {
  events: StreamEvent[]
}

const ChatStepList: FC<Props> = (props) => {
  // Props
  const { events: streamEventList } = props

  // Methods
  const getStepTypeName = useCallback((type: string) => {
    switch (type) {
      case 'text':
        return 'Text'
      case 'tool_call':
        return 'Tool Call'
      case 'tool_result':
        return 'Tool Result'
      default:
        return 'Unknown'
    }
  }, [])

  const getStepContent = useCallback(
    (step: Props['events'][number]) => {
      if (step.type === 'tool_call' || step.type === 'tool_result') {
        try {
          const parsedContent = JSON.parse(step.content)
          return parsedContent?.content?.content ?? 'Unknown content'
        } catch (error) {
          return `${getStepTypeName(step.type)}: ${step.content}`
        }
      }
      return `${getStepTypeName(step.type)}: ${step.content}`
    },
    [getStepTypeName]
  )

  // Template
  return (
    <div className='mb-2 bg-gray-50/50 p-4 backdrop-blur-2xl'>
      <Timeline>
        {streamEventList.map((eventStep, index) => (
          <Timeline.Item key={index}>
            <Timeline.Separator>
              <Timeline.Dot size='sm' variant='filled' />
              <Timeline.Connector />
            </Timeline.Separator>
            <Timeline.Content className='pb-2'>
              <p className='text-muted-foreground text-sm'>{getStepTypeName(eventStep.type)}</p>
              <p className='text-muted-foreground text-xs'>{getStepContent(eventStep)}</p>
            </Timeline.Content>
          </Timeline.Item>
        ))}
      </Timeline>
    </div>
  )
}

export default ChatStepList
