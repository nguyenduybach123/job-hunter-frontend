import { usePostsControllerFindAll } from '@/api/endpoints/posts'
import { QueryBoundary } from '@/components/common'
import PostList from '@/components/modules/posts'
import { FilterData, QueryData } from '@/types/base'
import { Post } from '@/types/post'

const ContentSection = () => {
  // Queries
  const getPostListQuery = usePostsControllerFindAll(
    {},
    {
      query: {
        select: (data) => (data as unknown as QueryData<FilterData<Post>>).data
      }
    }
  )

  return (
    <section className='flex-1 p-4'>
      <QueryBoundary query={getPostListQuery}>
        {(postPaginationData) => {
          console.log('Post list:', postPaginationData.data)
          return <PostList posts={postPaginationData.data} />
        }}
      </QueryBoundary>
    </section>
  )
}

export default ContentSection
