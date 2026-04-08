import { motion } from 'motion/react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getRelativeTime } from '@/utils/date'
import { BotIcon } from 'lucide-react'
import { cn } from '@/utils/ui'
import { ChatMessage } from '@/hooks'
import { FC } from 'react'

interface Props {
  userMessage: boolean
  message: ChatMessage
}

const messageVariants = {
  hidden: {
    opacity: 0,
    y: 10
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 12
    }
  }
}

const ContentMessageItem: FC<Props> = (props) => {
  // Props
  const { userMessage, message } = props

  // Template
  return (
    <motion.div
      variants={messageVariants}
      className={`flex ${userMessage ? 'justify-end' : 'flex-1 justify-start'} gap-3`}
    >
      {!userMessage && (
        <Avatar className='mt-1 h-8 w-8 flex-shrink-0 rounded-none!'>
          <AvatarFallback className='bg-primary text-primary-foreground rounded-none! border-2 border-white text-xs font-semibold shadow-2xl'>
            <BotIcon className='size-4' />
          </AvatarFallback>
        </Avatar>
      )}

      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        className={`group flex flex-col gap-1 ${userMessage ? 'items-end' : 'items-start'}`}
      >
        <div
          className={cn(
            'text-foreground px-4 py-3 text-sm leading-relaxed',
            userMessage ? 'bg-white shadow-sm transition-all duration-200 hover:shadow-md' : 'bg-transparent'
          )}
        >
          {message.content}
        </div>

        {message.timestamp && (
          <span
            className={`text-muted-foreground text-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${userMessage ? 'mr-1' : 'ml-1'}`}
          >
            {getRelativeTime(new Date(message.timestamp))}
          </span>
        )}
      </motion.div>

      {userMessage && (
        <Avatar className='mt-1 h-8 w-8 flex-shrink-0'>
          <AvatarImage
            src='https://media.gq.com/photos/687fc24fff2d6cc7ed88b29a/master/w_2560%2Cc_limit/tyler.jpg'
            alt='Tyler'
            className='rounded-none shadow-2xl'
          />
          <AvatarFallback className='bg-primary text-primary-foreground rounded-none! border-2 border-white text-xs font-semibold shadow-2xl'></AvatarFallback>
        </Avatar>
      )}
    </motion.div>
  )
}

export default ContentMessageItem
