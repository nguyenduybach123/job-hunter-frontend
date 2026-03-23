export interface Post {
  id: string;
  text: string;
  link: string;
  author?: string;
  timestamp?: string;
  foundKeywords: string[];
}

export interface StorageData {
  posts: Post[];
  lastScanTime: number;
}
