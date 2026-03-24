export interface Post {
  id: string;
  content: string;
  link: string;
  author?: string | null;
  email?: string | null;
  keywords: string[];
  isJob: boolean;
  processed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface StorageData {
  posts: Post[];
  lastScanTime: number;
}
