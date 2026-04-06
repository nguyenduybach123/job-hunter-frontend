import { Search, Filter } from 'lucide-react'
import { motion } from 'motion/react'
import { CheckCircle2, Eye, MessageCircle, AlertCircle } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { EmailStatus, Email } from '../../lib/types'

interface EmailFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedStatus: EmailStatus | 'all'
  onStatusChange: (status: EmailStatus | 'all') => void
}

const statuses: Array<{ value: EmailStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'sent', label: 'Sent' },
  { value: 'opened', label: 'Opened' },
  { value: 'replied', label: 'Replied' },
  { value: 'failed', label: 'Failed' }
]

export function EmailFilters({ searchQuery, onSearchChange, selectedStatus, onStatusChange }: EmailFiltersProps) {
  return (
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className='mb-6 space-y-4'>
      {/* Search */}
      <div className='relative'>
        <Search className='pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-slate-400 dark:text-slate-500' />
        <input
          type='text'
          placeholder='Search emails by recipient or subject...'
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className='w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-slate-900 placeholder-slate-500 transition-colors focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50 dark:placeholder-slate-400'
        />
      </div>

      {/* Status Filter */}
      <div className='flex items-center gap-2 overflow-x-auto pb-2'>
        <div className='flex flex-shrink-0 items-center gap-1 text-slate-600 dark:text-slate-400'>
          <Filter className='h-4 w-4' />
          <span className='text-sm font-medium'>Status:</span>
        </div>
        <div className='flex gap-2'>
          {statuses.map((status) => (
            <motion.button
              key={status.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onStatusChange(status.value)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-all ${
                selectedStatus === status.value
                  ? 'bg-blue-600 text-white dark:bg-blue-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {status.label}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

interface EmailRowProps {
  email: Email
  onClick: (email: Email) => void
  isSelected?: boolean
}

const statusConfig = {
  sent: {
    icon: CheckCircle2,
    color: 'text-blue-600 dark:text-blue-400',
    label: 'Sent'
  },
  opened: {
    icon: Eye,
    color: 'text-emerald-600 dark:text-emerald-400',
    label: 'Opened'
  },
  replied: {
    icon: MessageCircle,
    color: 'text-purple-600 dark:text-purple-400',
    label: 'Replied'
  },
  failed: {
    icon: AlertCircle,
    color: 'text-red-600 dark:text-red-400',
    label: 'Failed'
  }
}

export function EmailRow({ email, onClick, isSelected = false }: EmailRowProps) {
  const status = statusConfig[email.status]
  const StatusIcon = status.icon

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(email)}
      className={`group w-full cursor-pointer border-b border-slate-200 p-4 text-left transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 ${
        isSelected ? 'bg-blue-50 dark:bg-slate-800' : ''
      }`}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className='flex items-start gap-4'>
        <div className={`mt-1 flex-shrink-0 ${status.color}`}>
          <StatusIcon className='h-5 w-5' />
        </div>
        <div className='min-w-0 flex-1'>
          <div className='mb-1 flex items-baseline gap-2'>
            <h3 className='truncate font-semibold text-slate-900 dark:text-slate-50'>{email.recipient.name}</h3>
            <span className='flex-shrink-0 text-xs text-slate-500 dark:text-slate-400'>
              {formatDistanceToNow(email.sentAt, { addSuffix: true })}
            </span>
          </div>
          <p className='mb-1 truncate text-sm font-medium text-slate-900 dark:text-slate-100'>{email.subject}</p>
          <p className='truncate text-sm text-slate-600 dark:text-slate-400'>{email.preview}</p>
        </div>
        <div className='flex-shrink-0 rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500 dark:bg-slate-700 dark:text-slate-400'>
          {status.label}
        </div>
      </div>
    </motion.button>
  )
}
