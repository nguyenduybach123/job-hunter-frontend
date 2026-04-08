import { Post } from '@/types/post'
import { PostItemCard } from './components'

interface PostListProps {
  posts: Post[]
}

export default function PostList({ posts }: PostListProps) {
  return (
    <div className='space-y-4'>
      {posts.map((post) => (
        <PostItemCard key={post.id} post={post} />
      ))}
    </div>
  )
}
