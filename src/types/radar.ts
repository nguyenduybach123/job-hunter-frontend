export interface RadarGroup {
  id: string
  name: string
  url: string
  status: 'active' | 'paused'
  lastScanned: string
  jobCount: number
}

export interface ScanLog {
  id: string
  timestamp: string
  groupName: string
  status: 'success' | 'failed' | 'running'
  message: string
}
