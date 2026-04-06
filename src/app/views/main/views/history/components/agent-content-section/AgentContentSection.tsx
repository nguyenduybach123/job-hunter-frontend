import { FC } from 'react'
import { motion } from 'motion/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { getRelativeTime } from '@/utils/date'
import { ChatMessage } from '@/hooks'

type Props = {
  messages: ChatMessage[]
}

const AgentContentSection: FC<Props> = (props) => {
  const { messages: messageList } = props

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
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
        type: 'spring',
        stiffness: 100,
        damping: 12
      }
    }
  }

  const isUserMessage = (role?: string) => role === 'user'

  return (
    <section className='w-full pb-16'>
      <motion.div
        className='flex flex-col justify-end py-6'
        variants={containerVariants}
        initial='hidden'
        animate='visible'
      >
        {messageList.length === 0 ? (
          <div className='flex h-full items-center justify-center'>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className='text-center'
            >
              <div className='mb-3 text-4xl'>💬</div>
              <h3 className='text-foreground mb-2 text-lg font-semibold'>No messages yet</h3>
              <p className='text-muted-foreground text-sm'>Start a conversation to begin</p>
            </motion.div>
          </div>
        ) : (
          <div className='space-y-4'>
            {messageList.map((message, index) => (
              <motion.div
                key={message.id || index}
                variants={messageVariants}
                className={`flex ${isUserMessage(message.role) ? 'justify-end' : 'flex-1 justify-start'} gap-3`}
              >
                {!isUserMessage(message.role) && (
                  <Avatar className='mt-1 h-8 w-8 flex-shrink-0'>
                    <AvatarFallback className='bg-primary text-primary-foreground text-xs font-semibold'>
                      AI
                    </AvatarFallback>
                  </Avatar>
                )}

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  className={`group flex flex-col gap-1 ${isUserMessage(message.role) ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={
                      'text-foreground bg-white px-4 py-3 text-sm leading-relaxed shadow-sm transition-all duration-200 hover:shadow-md'
                    }
                  >
                    {message.content}
                  </div>

                  {message.timestamp && (
                    <span
                      className={`text-muted-foreground text-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${isUserMessage(message.role) ? 'mr-1' : 'ml-1'}`}
                    >
                      {getRelativeTime(new Date(message.timestamp))}
                    </span>
                  )}
                </motion.div>

                {isUserMessage(message.role) && (
                  <Avatar className='mt-1 h-8 w-8 flex-shrink-0'>
                    <AvatarFallback className='bg-primary text-primary-foreground text-xs font-semibold'>
                      ME
                    </AvatarFallback>
                  </Avatar>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  )
}

export default AgentContentSection
