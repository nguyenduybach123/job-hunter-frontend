import { useState, useMemo, useEffect } from 'react'
import { DynamicFilter } from '@/components/common'
import { FILTER_CONFIG, FILTER_DEFAULT_VALUES, JOB_FILTER_SCHEMA } from './lib/constants'
import { useNavigate } from 'react-router'
import { JobList } from '@/components/modules/jobs'
import { mockJobs } from '@/data/jobs'

function parseSalary(salary?: string): number {
  if (!salary) return 0
  const match = salary.match(/\$(\d+)k/)
  return match ? parseInt(match[1], 10) : 0
}

export default function JobsPage() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(true)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filters, setFilters] = useState(FILTER_DEFAULT_VALUES)

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const filteredJobs = useMemo(() => {
    let result = [...mockJobs]

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.description.toLowerCase().includes(searchLower) ||
          job.skills.some((skill) => skill.toLowerCase().includes(searchLower))
      )
    }

    // Location filter
    if (filters.location) {
      result = result.filter((job) => job.location === filters.location)
    }

    // Remote filter
    if (filters.isRemote === true) {
      result = result.filter((job) => job.isRemote)
    }

    // Salary filter
    if (filters.salaryMin > 0 || filters.salaryMax < 500) {
      result = result.filter((job) => {
        const salary = parseSalary(job.salary)
        if (salary === 0) return true // Include jobs without salary info
        return salary >= filters.salaryMin && salary <= filters.salaryMax
      })
    }

    // Skills filter
    if ((filters?.skills?.length ?? 0) > 0) {
      result = result.filter((job) => filters?.skills?.some((skill) => job.skills.includes(skill)))
    }

    return result
  }, [filters])

  const handleSave = (id: string) => {}

  const handleApply = (id: string) => {}

  const handleViewDetails = (id: string) => {
    navigate(`/jobs/${id}`)
  }

  const clearFilters = () => {
    setFilters(FILTER_DEFAULT_VALUES)
  }

  return (
    <main className='bg-background min-h-screen'>
      <div className='mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8'>
        <DynamicFilter schema={JOB_FILTER_SCHEMA} onSubmit={() => {}} fieldConfig={FILTER_CONFIG}>
          <DynamicFilter.Sidebar open={isFilterOpen} onClose={() => setIsFilterOpen(false)}>
            <div className='space-y-5'>
              <DynamicFilter.Fields />
              <DynamicFilter.Actions resetLabel='Xóa' submitLabel='Tìm kiếm' />
            </div>
          </DynamicFilter.Sidebar>
        </DynamicFilter>

        <div className='mt-6'>
          <div className='text-muted-foreground mb-4 flex items-center justify-between text-sm'>
            <span>{filteredJobs.length} jobs found</span>
          </div>

          <JobList data={filteredJobs} />
        </div>
      </div>
    </main>
  )
}
