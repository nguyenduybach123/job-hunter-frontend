import { Badge } from '@/components/ui/badge'
import { Job } from '@/types/job'
import { ArrowUpRight, MapPin, DollarSign } from 'lucide-react'
import { motion } from 'motion/react'
import { FC } from 'react'

interface Props {
  job: Job
}

const JobCard: FC<Props> = (props) => {
  const { job } = props
  const { title, company, location, salary, requirements, description, contactEmail, matchPercentage } = job

  const skillsList = requirements
    .split(',')
    .map((s) => s.trim())
    .slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className='group border-border relative overflow-hidden rounded-none border bg-white backdrop-blur-sm transition-transform duration-300 hover:-translate-y-2'
    >
      {/* Match Badge */}
      <Badge className='absolute top-3 right-3 text-xs font-bold'>
        {matchPercentage ? `Match: ${matchPercentage}%` : 'No Match Data'}
      </Badge>

      {/* Content */}
      <div className='mt-4 space-y-4 p-6'>
        {/* Header */}
        <div className='space-y-2'>
          <h3 className='text-foreground group-hover:text-primary text-md font-bold transition-colors'>{title}</h3>
          <p className='text-muted-foreground text-sm font-medium'>{company}</p>
        </div>

        {/* Job Info Grid */}
        <div className='grid grid-cols-2 gap-3'>
          <div className='flex items-start gap-2'>
            <MapPin className='text-primary mt-0.5 h-4 w-4 flex-shrink-0' />
            <span className='text-foreground text-sm'>{location}</span>
          </div>
          <div className='flex items-start gap-2'>
            <DollarSign className='text-primary mt-0.5 h-4 w-4 flex-shrink-0' />
            <span className='text-foreground text-sm font-semibold'>{salary}</span>
          </div>
        </div>

        {/* Description */}
        <p className='text-muted-foreground line-clamp-2 text-sm'>{description}</p>

        {/* Skills Tags */}
        <div className='flex flex-wrap gap-2'>
          {skillsList.map((skill, idx) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
              className='bg-primary/10 text-primary border-primary/20 rounded-none border px-2 py-1 text-xs font-medium'
            >
              {skill}
            </motion.span>
          ))}
        </div>

        {/* Footer */}
        <div className='border-border/50 flex items-center justify-between border-t pt-2'>
          <a
            href={`mailto:${contactEmail}`}
            className='text-muted-foreground hover:text-primary text-xs font-medium transition-colors'
          >
            {contactEmail}
          </a>
          <motion.div
            whileHover={{ x: 2, y: -2 }}
            className='bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground cursor-pointer rounded-none p-2 transition-all'
          >
            <ArrowUpRight className='h-4 w-4' />
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default JobCard
