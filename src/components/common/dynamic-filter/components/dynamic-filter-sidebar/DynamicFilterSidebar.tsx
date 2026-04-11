'use client'

import { FC, ReactNode } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  open?: boolean
  children?: ReactNode
  onClose?: () => void
}

const DynamicFilterSidebar: FC<Props> = (props) => {
  // Props
  const { open, children, onClose } = props

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className='fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden'
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: open ? 320 : 0,
          opacity: open ? 1 : 0
        }}
        transition={{
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1]
        }}
        className='border-border/50 bg-background/95 relative z-50 h-screen overflow-hidden border-r backdrop-blur-sm'
      >
        <motion.div
          initial={false}
          animate={{ x: open ? 0 : -320 }}
          transition={{
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1]
          }}
          className='flex h-full w-80 flex-col'
        >
          {/* Header */}
          <div className='border-border/50 relative border-b px-6 py-5'>
            <div className='flex items-start justify-between gap-3'>
              <div className='space-y-1'>
                <h3 className='text-base font-semibold tracking-tight'>Bộ lọc</h3>
                <p className='text-muted-foreground text-xs'>Tùy chỉnh kết quả tìm kiếm</p>
              </div>
              {onClose && (
                <Button variant='ghost' size='icon' className='-mt-1 -mr-2 h-7 w-7 lg:hidden' onClick={onClose}>
                  <X className='h-4 w-4' />
                </Button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className='flex-1 overflow-x-hidden overflow-y-auto'>
            <div className='px-6 py-4'>{children}</div>
          </div>
        </motion.div>
      </motion.aside>
    </>
  )
}

export default DynamicFilterSidebar
