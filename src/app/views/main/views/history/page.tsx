'use client'

import { useState } from 'react'
import { LightRays } from '@/components/ui/light-rays'
import { AgentContentSection, SearchBarSection } from './components'
import { AgentChat } from '@/components/modules/chat'

const Home = () => {
  return (
    <div className='h-screen space-y-8'>
      <LightRays />
      <AgentChat>
        <AgentChat.Header>
          <h1 className='font-mono text-xl md:text-3xl'>The job you are looking for</h1>
        </AgentChat.Header>
        <AgentChat.Content>{(messages) => <AgentContentSection messages={messages} />}</AgentChat.Content>
        <AgentChat.Prompt>
          <SearchBarSection />
        </AgentChat.Prompt>
      </AgentChat>
    </div>
  )
}

export default Home
