import { Job } from '@/types/job'
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import { JobDetailContent } from './components'

const getJobById = (id: string): Job | null => ({
  id: '1',
  title: 'Senior Frontend Engineer',
  company: 'Vercel',
  companyDescription:
    'Vercel is the platform for frontend developers, providing the speed and reliability innovators need to create at the moment of inspiration.',
  companySize: '500-1000 employees',
  companyIndustry: 'Cloud Infrastructure',
  companyWebsite: 'https://vercel.com',
  location: 'San Francisco, CA',
  salary: '$180k - $250k',
  matchScore: 92,
  description:
    'Build the future of web development with React, Next.js, and TypeScript. Join our team to create world-class developer experiences.',
  fullDescription:
    'We are looking for a Senior Frontend Engineer to join our growing team. You will be responsible for building and maintaining our web applications, collaborating with designers and backend engineers, and contributing to our open-source projects. This is an exciting opportunity to work on cutting-edge technology that powers millions of websites.',
  responsibilities: [
    'Design and implement new features for our web applications',
    'Write clean, maintainable, and well-tested code',
    'Collaborate with cross-functional teams to define and ship new features',
    'Mentor junior developers and contribute to engineering best practices',
    'Participate in code reviews and architectural discussions',
    'Optimize applications for maximum speed and scalability'
  ],
  requirements: [
    '5+ years of experience with modern JavaScript/TypeScript',
    'Strong proficiency with React and Next.js',
    'Experience with CSS-in-JS solutions and Tailwind CSS',
    'Familiarity with testing frameworks (Jest, Cypress)',
    'Understanding of web performance optimization techniques',
    'Excellent communication and collaboration skills'
  ],
  benefits: [
    'Competitive salary and equity package',
    'Flexible remote work options',
    'Health, dental, and vision insurance',
    'Unlimited PTO policy',
    '401(k) with company match',
    'Home office stipend',
    'Professional development budget'
  ],
  skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  isRemote: true,
  postedAt: '2026-04-08',
  employmentType: 'Full-time',
  experienceLevel: 'Senior'
})

export default function JobDetailPage() {
  const params = useParams()
  const router = useNavigate()
  const [job, setJob] = useState<Job | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchJob = async () => {
      setIsLoading(true)
      // Simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 300))

      const id = params.id as string
      const foundJob = getJobById(id)

      if (foundJob) {
        setJob(foundJob)
      }
      setIsLoading(false)
    }

    fetchJob()
  }, [params.id])

  const handleSave = () => {
    if (!job) return
  }

  const handleApply = () => {
    if (!job) return
    // In a real app, this would open an application modal or redirect
    window.open(
      `mailto:careers@${job.company.toLowerCase().replace(/\s+/g, '')}.com?subject=Application for ${job.title}`,
      '_blank'
    )
  }

  if (!job) {
    return (
      <div className='bg-background flex min-h-screen flex-col items-center justify-center'>
        <div className='space-y-4 text-center'>
          <h1 className='text-foreground text-2xl font-bold'>Job not found</h1>
          <p className='text-muted-foreground'>
            The job you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <button
            onClick={() => router.push('/')}
            className='border-border bg-card text-foreground hover:bg-accent inline-flex items-center gap-2 border px-4 py-2 text-sm font-medium transition-colors'
          >
            Back to jobs
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='bg-background min-h-screen'>
      <JobDetailContent job={job} />
    </div>
  )
}
