import { FieldConfig } from '@/components/common/dynamic-filter'
import { z } from 'zod'

export const JOB_FILTER_SCHEMA = z
  .object({
    search: z.string().optional(),

    location: z.string().optional(),

    isRemote: z.boolean().optional(),

    salaryMin: z.number().min(0, 'Min salary must be >= 0').default(0),

    salaryMax: z.number().min(0, 'Max salary must be >= 0').default(500),

    skills: z.array(z.string()).optional()
  })
  .refine((data) => data.salaryMin === undefined || data.salaryMax === undefined || data.salaryMin <= data.salaryMax, {
    message: 'Min salary must be less than or equal to Max salary',
    path: ['salaryMax']
  })

export const FILTER_DEFAULT_VALUES: z.infer<typeof JOB_FILTER_SCHEMA> = {
  search: '',
  location: '',
  isRemote: false,
  salaryMin: 0,
  salaryMax: 500,
  skills: []
}

export const FILTER_CONFIG: Record<string, FieldConfig> = {
  search: {
    type: 'text',
    label: 'Search',
    placeholder: 'Search by title, company, skills...'
  },

  location: {
    type: 'text',
    label: 'Location',
    placeholder: 'Enter location'
  },

  isRemote: {
    type: 'checkbox',
    label: 'Remote Only'
  },

  salaryMin: {
    type: 'number',
    label: 'Min Salary',
    placeholder: '0'
  },

  salaryMax: {
    type: 'number',
    label: 'Max Salary',
    placeholder: '500'
  }
}
