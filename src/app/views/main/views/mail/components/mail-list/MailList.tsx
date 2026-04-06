'use client'

import { useState, useMemo } from 'react'

import { ScrollArea } from '@/components/ui/scroll-area'
import { Mail } from 'lucide-react'
import { Email, EmailStatus } from '../../lib/types'
import { EmailFilters, EmailRow } from '../mail-filter/MailFilter'
import { AnimatePresence, motion } from 'motion/react'
import { EmailPreviewDrawer } from '../mail-review-drawer/MailReviewDrawer'

interface EmailListProps {
  emails: Email[]
}

export function EmailList({ emails }: EmailListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<EmailStatus | 'all'>('all')
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  // Filter emails based on search and status
  const filteredEmails = useMemo(() => {
    return emails.filter((email) => {
      const matchesSearch =
        email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.recipient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.recipient.email.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = selectedStatus === 'all' || email.status === selectedStatus

      return matchesSearch && matchesStatus
    })
  }, [emails, searchQuery, selectedStatus])

  // Calculate stats
  const stats = useMemo(() => {
    return {
      total: emails.length,
      opened: emails.filter((e) => e.status === 'opened').length,
      replied: emails.filter((e) => e.status === 'replied').length,
      failed: emails.filter((e) => e.status === 'failed').length
    }
  }, [emails])

  const handleEmailSelect = (email: Email) => {
    setSelectedEmail(email)
    setIsDrawerOpen(true)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      {/* <div className='border-b border-slate-200 bg-white px-6 py-6 dark:border-slate-700 dark:bg-slate-900'>
        <div className='mb-4'>
          <h1 className='mb-1 text-3xl font-bold text-slate-900 dark:text-slate-50'>Sent Emails</h1>
          <p className='text-slate-600 dark:text-slate-400'>Manage and track your outgoing emails</p>
        </div>
        <StatsBar
          totalSent={stats.total}
          totalOpened={stats.opened}
          totalReplied={stats.replied}
          totalFailed={stats.failed}
        />
      </div> */}

      {/* Filters */}
      <div className='bg-white px-6 pt-6 dark:bg-slate-900'>
        <EmailFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
        />
      </div>

      {/* Email List */}
      <div className='flex flex-1 flex-col overflow-hidden bg-white dark:bg-slate-900'>
        <ScrollArea className='flex-1'>
          <motion.div variants={containerVariants} initial='hidden' animate='visible'>
            {filteredEmails.length > 0 ? (
              <AnimatePresence mode='popLayout'>
                {filteredEmails.map((email) => (
                  <EmailRow
                    key={email.id}
                    email={email}
                    onClick={handleEmailSelect}
                    isSelected={selectedEmail?.id === email.id}
                  />
                ))}
              </AnimatePresence>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className='flex h-96 flex-col items-center justify-center text-slate-500 dark:text-slate-400'
              >
                <div className='mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800'>
                  <Mail className='h-8 w-8 text-slate-400 dark:text-slate-500' />
                </div>
                <p className='mb-2 text-lg font-medium'>No emails found</p>
                <p className='text-sm'>
                  {searchQuery ? 'Try adjusting your search query' : 'No emails match the selected status'}
                </p>
              </motion.div>
            )}
          </motion.div>
        </ScrollArea>
      </div>

      {/* Preview Drawer */}
      <EmailPreviewDrawer
        email={selectedEmail}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false)
          setTimeout(() => setSelectedEmail(null), 300)
        }}
      />
    </div>
  )
}
