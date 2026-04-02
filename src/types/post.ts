export interface Post {
  id: string
  content: string
  link: string
  author?: string | null
  email?: string | null
  keywords: string[]
  createdAt: string
  updatedAt: Date
}

export interface StorageData {
  posts: Post[]
  lastScanTime: number
}
