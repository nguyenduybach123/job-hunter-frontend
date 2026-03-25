import { FC } from 'react'
import { motion } from 'motion/react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, User, Clock } from 'lucide-react'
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
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className='cursor-pointer'
      onClick={handleClick}
    >
      <Card className='rounded-2xl border border-gray-200 bg-white/80 shadow-md backdrop-blur transition-all duration-300 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900/80'>
        <CardContent className='flex flex-col gap-4 p-5'>
          {/* Header */}
          <div className='flex items-center justify-between text-sm text-gray-500'>
            <div className='flex items-center gap-2'>
              <User size={16} />
              <span className='font-medium text-gray-700 dark:text-gray-300'>{post.author || 'Unknown'}</span>
            </div>

            {post.createdAt && (
              <div className='flex items-center gap-1'>
                <Clock size={14} />
                <span>
                  {new Date(post.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <p className='text-sm leading-relaxed text-gray-800 dark:text-gray-200'>{truncateText(post.content)}</p>

          {/* Keywords */}
          <div className='flex flex-wrap gap-2'>
            {post.keywords.map((keyword) => (
              <Badge key={keyword} variant='secondary' className='rounded-full px-3 py-1 text-xs'>
                #{keyword}
              </Badge>
            ))}
          </div>

          {/* Footer */}
          <div className='text-primary flex items-center justify-end gap-1 text-sm font-medium'>
            <span>Xem chi tiết</span>
            <ExternalLink size={16} />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default PostItemCard
