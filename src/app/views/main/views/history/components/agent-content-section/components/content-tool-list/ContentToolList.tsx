import { JobList } from '@/components/modules/jobs'
import { MCPTools } from '@/enums/mcp'
import { ToolData } from '@/hooks/use-chat-stream'
import { FC } from 'react'

interface Props {
  tools: ToolData[]
}

const ContentToolList: FC<Props> = (props) => {
  // Props
  const { tools: toolList } = props

  console.log('Rendering ContentToolList with tools:', toolList)

  // Methods
  const handleToolContentTemplate = (toolData: ToolData) => {
    switch (toolData.name) {
      case MCPTools.SEARCH_JOBS:
        return <JobList data={toolData.data} />
      default:
        return null
    }
  }

  return (
    <div className='space-y-4'>
      {toolList.map((tool, index) => (
        <div key={index} className='my-4'>
          {handleToolContentTemplate(tool)}
        </div>
      ))}
    </div>
  )
}

export default ContentToolList
