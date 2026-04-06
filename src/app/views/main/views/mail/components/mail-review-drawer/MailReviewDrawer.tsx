import { X, Download, Reply, MoreVertical } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { formatDistanceToNow, formatDate } from 'date-fns'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Email } from '../../lib/types'

interface EmailPreviewDrawerProps {
  email: Email | null
  isOpen: boolean
  onClose: () => void
}

export function EmailPreviewDrawer({ email, isOpen, onClose }: EmailPreviewDrawerProps) {
  const drawerVariants = {
    hidden: { x: 400, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    },
    exit: {
      x: 400,
      opacity: 0,
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    }
  }

  if (!email) return null

  const statusColors = {
    sent: 'text-blue-600 dark:text-blue-400',
    opened: 'text-emerald-600 dark:text-emerald-400',
    replied: 'text-purple-600 dark:text-purple-400',
    failed: 'text-red-600 dark:text-red-400'
  }

  const statusBg = {
    sent: 'bg-blue-50 dark:bg-blue-950',
    opened: 'bg-emerald-50 dark:bg-emerald-950',
    replied: 'bg-purple-50 dark:bg-purple-950',
    failed: 'bg-red-50 dark:bg-red-950'
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className='fixed inset-0 z-40 bg-black/20 dark:bg-black/40'
          />
          <motion.div
            variants={drawerVariants}
            initial='hidden'
            animate='visible'
            exit='exit'
            className='fixed top-0 right-0 z-50 flex h-screen w-full flex-col border-l border-slate-200 bg-white shadow-xl sm:w-96 dark:border-slate-700 dark:bg-slate-900'
          >
            {/* Header */}
            <div className='flex items-center justify-between border-b border-slate-200 p-6 dark:border-slate-700'>
              <div className='flex-1'>
                <h2 className='truncate text-lg font-semibold text-slate-900 dark:text-slate-50'>{email.subject}</h2>
              </div>
              <button
                onClick={onClose}
                className='ml-2 rounded-lg p-2 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800'
              >
                <X className='h-5 w-5 text-slate-600 dark:text-slate-400' />
              </button>
            </div>

            {/* Content */}
            <ScrollArea className='flex-1 overflow-hidden'>
              <div className='p-6'>
                {/* Recipient Info */}
                <div className='mb-6 border-b border-slate-200 pb-6 dark:border-slate-700'>
                  <div className='mb-4 flex items-center gap-3'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700'>
                      <span className='text-sm font-semibold text-slate-700 dark:text-slate-300'>
                        {email.recipient.avatar}
                      </span>
                    </div>
                    <div>
                      <p className='font-semibold text-slate-900 dark:text-slate-50'>{email.recipient.name}</p>
                      <p className='text-sm text-slate-600 dark:text-slate-400'>{email.recipient.email}</p>
                    </div>
                  </div>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='text-slate-600 dark:text-slate-400'>
                      {formatDate(email.sentAt, 'MMM dd, yyyy • h:mm a')}
                    </span>
                    <motion.span whileHover={{ scale: 1.05 }}>
                      {email.status.charAt(0).toUpperCase() + email.status.slice(1)}
                    </motion.span>
                  </div>
                </div>

                {/* Engagement Timeline */}
                <div className='mb-6 border-b border-slate-200 pb-6 dark:border-slate-700'>
                  <h3 className='mb-3 text-sm font-semibold text-slate-900 dark:text-slate-50'>Activity</h3>
                  <div className='space-y-2 text-sm'>
                    <div className='flex items-center justify-between'>
                      <span className='text-slate-600 dark:text-slate-400'>Sent</span>
                      <span className='font-medium text-slate-900 dark:text-slate-50'>
                        {formatDistanceToNow(email.sentAt, { addSuffix: true })}
                      </span>
                    </div>
                    {email.openedAt && (
                      <div className='flex items-center justify-between'>
                        <span className='text-slate-600 dark:text-slate-400'>Opened</span>
                        <span className='font-medium text-slate-900 dark:text-slate-50'>
                          {formatDistanceToNow(email.openedAt, { addSuffix: true })}
                        </span>
                      </div>
                    )}
                    {email.repliedAt && (
                      <div className='flex items-center justify-between'>
                        <span className='text-slate-600 dark:text-slate-400'>Replied</span>
                        <span className='font-medium text-slate-900 dark:text-slate-50'>
                          {formatDistanceToNow(email.repliedAt, { addSuffix: true })}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Email Body */}
                <div className='mb-6'>
                  <h3 className='mb-3 text-sm font-semibold text-slate-900 dark:text-slate-50'>Message</h3>
                  <div className='rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800'>
                    <p className='text-sm leading-relaxed whitespace-pre-wrap text-slate-700 dark:text-slate-300'>
                      {email.body}
                    </p>
                  </div>
                </div>

                {/* Attachments */}
                {email.attachments && email.attachments.length > 0 && (
                  <div className='border-b border-slate-200 pb-6 dark:border-slate-700'>
                    <h3 className='mb-3 text-sm font-semibold text-slate-900 dark:text-slate-50'>Attachments</h3>
                    <div className='space-y-2'>
                      {email.attachments.map((attachment, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ scale: 1.02 }}
                          className='flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700'
                        >
                          <span className='text-sm font-medium text-slate-900 dark:text-slate-50'>
                            {attachment.name}
                          </span>
                          <span className='text-xs text-slate-500 dark:text-slate-400'>{attachment.size}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Footer Actions */}
            <div className='border-t border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800'>
              <div className='flex gap-2'>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className='flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600'
                >
                  <Reply className='h-4 w-4' />
                  Reply
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className='flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-50 dark:hover:bg-slate-600'
                >
                  <Download className='h-4 w-4' />
                  Export
                </motion.button>
                <button className='flex items-center justify-center rounded-lg p-2 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700'>
                  <MoreVertical className='h-4 w-4 text-slate-600 dark:text-slate-400' />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
