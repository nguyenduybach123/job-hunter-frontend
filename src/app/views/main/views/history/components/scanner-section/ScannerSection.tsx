import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { usePostsControllerCreateBatch } from '@/api/endpoints/posts'
import { toast } from 'sonner'

type MessageType = 'START_SCAN' | 'STOP_SCAN' | 'SCAN_STARTED' | 'SCAN_PROGRESS' | 'SCAN_DONE' | 'SCAN_ERROR'

interface ScanProgressPayload {
  progress: number
  total: number
  matched: number
  scrolls: number
}

interface ScanMessage {
  type: MessageType
  payload?: any
}

// Component
const ScannerSection = () => {
  // States
  const [progress, setProgress] = useState(0)
  const [scanning, setScanning] = useState(false)
  const [stats, setStats] = useState({ total: 0, matched: 0, scrolls: 0 })

  // Mutations
  const saveScanResultsMutation = usePostsControllerCreateBatch()

  // Methods
  const handleStart = useCallback(() => {
    window.chrome?.runtime?.sendMessage({ type: 'START_SCAN' })
  }, [])

  const handleStop = useCallback(() => {
    window.chrome?.runtime?.sendMessage({ type: 'STOP_SCAN' })
  }, [])

  const handleSaveResults = useCallback(
    async (results: any[]) => {
      try {
        await saveScanResultsMutation.mutateAsync({
          data: {
            posts: results.map((result) => ({
              content: result.content as string,
              link: result.link as string,
              author: result.author as string,
              keywords: result.keywords as string[],
              isJob: true
            }))
          }
        })

        toast.success('Scan results saved successfully')
      } catch (error) {
        console.error('Error saving scan results:', error)
        toast.error('Error saving scan results')
      }
    },
    [saveScanResultsMutation]
  )

  // Effects
  useEffect(() => {
    const listener = (msg: ScanMessage) => {
      switch (msg.type) {
        case 'SCAN_STARTED':
          setScanning(true)
          setProgress(0)
          setStats({ total: 0, matched: 0, scrolls: 0 })
          break
        case 'SCAN_PROGRESS':
          setProgress(msg.payload.progress)
          setStats({
            total: msg.payload.total,
            matched: msg.payload.matched,
            scrolls: msg.payload.scrolls
          })
          break
        case 'STOP_SCAN':
        case 'SCAN_ERROR':
        case 'SCAN_DONE':
          console.log('Scan completed or stopped:', msg)
          setScanning(false)
          setProgress(100)
          if (msg.payload?.results) {
            handleSaveResults(msg.payload.results)
          }
          break
        case 'SCAN_ERROR':
          setScanning(false)
          setProgress(100)
          break
        default:
          break
      }
    }
    window.chrome?.runtime?.onMessage.addListener(listener)
    return () => {
      window.chrome?.runtime?.onMessage.removeListener(listener)
    }
  }, [])

  return (
    <div className='flex w-full justify-center py-8'>
      <Card className='w-full flex-1 rounded-none'>
        <CardHeader>
          <CardTitle>Facebook Post Scanner</CardTitle>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <div className='flex gap-2'>
            <Button onClick={handleStart} disabled={scanning}>
              Start
            </Button>
            <Button onClick={handleStop} variant='outline'>
              Stop
            </Button>
          </div>
          <div className='flex flex-col gap-2'>
            <span className='text-muted-foreground text-xs'>Progress</span>
            <Progress value={progress} />
          </div>
          <div className='mt-2 flex gap-4'>
            <div className='flex flex-col items-center'>
              <span className='text-muted-foreground text-xs'>Total Scanned</span>
              <Badge variant='secondary'>{stats.total}</Badge>
            </div>
            <div className='flex flex-col items-center'>
              <span className='text-muted-foreground text-xs'>Matched Posts</span>
              <Badge>{stats.matched}</Badge>
            </div>
            <div className='flex flex-col items-center'>
              <span className='text-muted-foreground text-xs'>Scroll Count</span>
              <Badge variant='outline'>{stats.scrolls}</Badge>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <span className='text-muted-foreground text-xs'>{scanning ? 'Scanning in progress...' : 'Idle'}</span>
        </CardFooter>
      </Card>
    </div>
  )
}

export default ScannerSection
