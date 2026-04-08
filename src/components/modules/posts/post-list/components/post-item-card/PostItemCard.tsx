import { FC } from 'react'
import { motion } from 'motion/react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowUpRight, User, Calendar } from 'lucide-react'
import { Post } from '@/types/post'

interface Props {
  post: Post
}

const PostItemCard: FC<Props> = ({ post }) => {
  const handleClick = () => {
    window.open(post.link, '_blank')
  }

  const truncateText = (text: string, maxLength: number = 180) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  return (
    <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }} className='cursor-pointer' onClick={handleClick}>
      <Card className='group relative border border-neutral-200 bg-white/50 backdrop-blur-sm transition-all duration-500 hover:border-neutral-300 hover:bg-white hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-950/50 dark:hover:border-neutral-700 dark:hover:bg-neutral-950'>
        <CardContent className='flex flex-col gap-5 p-6'>
          {/* Header */}
          <div className='flex items-center justify-between gap-4'>
            <div className='flex min-w-0 items-center gap-2.5'>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className='flex-shrink-0 rounded-full bg-neutral-100 p-2 dark:bg-neutral-800'
              >
                <User size={14} className='text-neutral-600 dark:text-neutral-400' />
              </motion.div>
              <span className='font-500 truncate text-sm text-neutral-700 dark:text-neutral-300'>
                {post.author || 'Unknown'}
              </span>
            </div>

            {post.createdAt && (
              <div className='flex flex-shrink-0 items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-500'>
                <Calendar size={13} />
                <span className='whitespace-nowrap'>
                  {new Date(post.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <motion.p
            initial={{ opacity: 0.8 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'
          >
            {truncateText(post.content)}
          </motion.p>

          {/* Keywords */}
          <div className='flex flex-wrap gap-2'>
            {post.keywords.map((keyword, idx) => (
              <motion.div
                key={keyword}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Badge
                  variant='secondary'
                  className='font-500 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 transition-colors duration-300 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700'
                >
                  {keyword}
                </Badge>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            className='font-500 inline-flex items-center gap-2 text-sm text-neutral-900 dark:text-neutral-100'
            animate={{ x: 0 }}
            whileHover={{ x: 2 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <span>Xem chi tiết</span>
            <motion.div whileHover={{ x: 3, rotate: 45 }} transition={{ type: 'spring', stiffness: 400 }}>
              <ArrowUpRight size={16} className='opacity-60' />
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default PostItemCard
