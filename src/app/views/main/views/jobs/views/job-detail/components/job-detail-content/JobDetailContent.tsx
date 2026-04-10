import { motion } from 'motion/react'
import { CheckCircle2, Globe } from 'lucide-react'

interface JobDetailContentProps {
  job: any
}

const sectionVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
}

const JobDetailContent = ({ job }: JobDetailContentProps) => {
  return (
    <div className='mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8'>
      <div className='grid gap-8 lg:grid-cols-3'>
        <div className='space-y-8 lg:col-span-2'>
          <motion.section
            variants={sectionVariants}
            initial='hidden'
            animate='visible'
            transition={{ delay: 0.1 }}
            className='space-y-4'
          >
            <h2 className='text-foreground text-lg font-semibold'>About the Role</h2>
            <p className='text-muted-foreground leading-relaxed'>{job.fullDescription || job.description}</p>
          </motion.section>

          {job.responsibilities && job.responsibilities.length > 0 && (
            <motion.section
              variants={sectionVariants}
              initial='hidden'
              animate='visible'
              transition={{ delay: 0.2 }}
              className='space-y-4'
            >
              <h2 className='text-foreground text-lg font-semibold'>Responsibilities</h2>
              <ul className='space-y-3'>
                {job.responsibilities.map((item, index) => (
                  <li key={index} className='text-muted-foreground flex items-start gap-3'>
                    <CheckCircle2 className='text-match-high mt-0.5 size-4 shrink-0' />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          )}

          {job.requirements && job.requirements.length > 0 && (
            <motion.section
              variants={sectionVariants}
              initial='hidden'
              animate='visible'
              transition={{ delay: 0.3 }}
              className='space-y-4'
            >
              <h2 className='text-foreground text-lg font-semibold'>Requirements</h2>
              <ul className='space-y-3'>
                {job.requirements.map((item, index) => (
                  <li key={index} className='text-muted-foreground flex items-start gap-3'>
                    <CheckCircle2 className='text-foreground mt-0.5 size-4 shrink-0' />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          )}

          {job.benefits && job.benefits.length > 0 && (
            <motion.section
              variants={sectionVariants}
              initial='hidden'
              animate='visible'
              transition={{ delay: 0.4 }}
              className='space-y-4'
            >
              <h2 className='text-foreground text-lg font-semibold'>Benefits</h2>
              <ul className='grid gap-3 sm:grid-cols-2'>
                {job.benefits.map((item, index) => (
                  <li key={index} className='text-muted-foreground flex items-center gap-3'>
                    <CheckCircle2 className='text-match-medium size-4 shrink-0' />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          )}
        </div>

        <motion.aside
          variants={sectionVariants}
          initial='hidden'
          animate='visible'
          transition={{ delay: 0.2 }}
          className='space-y-6'
        >
          <div className='border-border bg-card border p-6'>
            <h3 className='text-foreground mb-4 text-lg font-semibold'>About {job.company}</h3>
            {job.companyDescription && (
              <p className='text-muted-foreground mb-4 text-sm leading-relaxed'>{job.companyDescription}</p>
            )}
            <dl className='space-y-3 text-sm'>
              {job.companyIndustry && (
                <div className='flex justify-between'>
                  <dt className='text-muted-foreground'>Industry</dt>
                  <dd className='text-foreground font-medium'>{job.companyIndustry}</dd>
                </div>
              )}
              {job.companySize && (
                <div className='flex justify-between'>
                  <dt className='text-muted-foreground'>Company size</dt>
                  <dd className='text-foreground font-medium'>{job.companySize}</dd>
                </div>
              )}
              {job.companyWebsite && (
                <div className='flex justify-between'>
                  <dt className='text-muted-foreground'>Website</dt>
                  <dd>
                    <a
                      href={job.companyWebsite}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-foreground inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline'
                    >
                      Visit
                      <Globe className='size-3' />
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className='border-border bg-card border p-6'>
            <h3 className='text-foreground mb-4 text-lg font-semibold'>Job Details</h3>
            <dl className='space-y-3 text-sm'>
              <div className='flex justify-between'>
                <dt className='text-muted-foreground'>Location</dt>
                <dd className='text-foreground font-medium'>{job.location}</dd>
              </div>
              {job.salary && (
                <div className='flex justify-between'>
                  <dt className='text-muted-foreground'>Salary</dt>
                  <dd className='text-foreground font-medium'>{job.salary}</dd>
                </div>
              )}
              {job.employmentType && (
                <div className='flex justify-between'>
                  <dt className='text-muted-foreground'>Type</dt>
                  <dd className='text-foreground font-medium'>{job.employmentType}</dd>
                </div>
              )}
              {job.experienceLevel && (
                <div className='flex justify-between'>
                  <dt className='text-muted-foreground'>Level</dt>
                  <dd className='text-foreground font-medium'>{job.experienceLevel}</dd>
                </div>
              )}
              <div className='flex justify-between'>
                <dt className='text-muted-foreground'>Remote</dt>
                <dd className='text-foreground font-medium'>{job.isRemote ? 'Yes' : 'No'}</dd>
              </div>
            </dl>
          </div>
        </motion.aside>
      </div>
    </div>
  )
}

export default JobDetailContent
