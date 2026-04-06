'use client'

import { motion } from 'motion/react'

export const TypingIndicator = () => {
  return (
    <div className='mb-4 flex'>
      <div className='bg-card rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm'>
        <div className='flex gap-1'>
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className='bg-muted-foreground/60 size-2 rounded-full'
              animate={{
                y: [0, -8, 0]
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
