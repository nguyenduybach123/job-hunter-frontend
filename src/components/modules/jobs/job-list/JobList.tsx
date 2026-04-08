import { Job } from '@/types/job'
import { FC } from 'react'
import { JobItemCard } from './components'

interface Props {
  data: Job[]
}

const JobList: FC<Props> = (props) => {
  // Props
  const { data: jobList } = props

  // Template
  return (
    <div className='grid grid-cols-1 space-y-4 md:grid-cols-2 md:gap-6 md:space-y-0 lg:grid-cols-2'>
      {jobList.map((job) => (
        <JobItemCard key={job.id} job={job} />
      ))}
    </div>
  )
}

export default JobList
