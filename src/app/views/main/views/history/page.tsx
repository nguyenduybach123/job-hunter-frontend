import { Fragment } from 'react/jsx-runtime'
import { AgentContentSection, SearchBarSection } from './components'
import { AgentChat } from '@/components/modules/chat'

const Home = () => {
  return (
    <div className='space-y-8'>
      <AgentChat>
        <AgentChat.Header>
          <h1 className='font-mono text-xl md:text-3xl'>The job you are looking for</h1>
        </AgentChat.Header>
        <AgentChat.Content>
          {(messages) => (
            <Fragment>
              <AgentContentSection messages={messages} />
              <AgentChat.MessageBot />
            </Fragment>
          )}
        </AgentChat.Content>
        <AgentChat.Prompt>
          <SearchBarSection />
        </AgentChat.Prompt>
      </AgentChat>
    </div>
  )
}

export default Home
