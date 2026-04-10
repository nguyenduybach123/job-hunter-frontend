import { useCallback, useEffect, useState } from 'react'

// hooks/use-multi-scanner.ts
interface ScanState {
  progress: number
  isScanning: boolean
  stats: { total: number; matched: number; scrolls: number }
}

export const useMultiScanner = (onScanDone?: (id: string, results: any[]) => void) => {
  // Key là groupId
  const [scanStates, setScanStates] = useState<Record<string, ScanState>>({})

  const startScan = useCallback((id: string, url: string) => {
    // Khởi tạo state cho group này
    setScanStates((prev) => ({
      ...prev,
      [id]: { progress: 0, isScanning: true, stats: { total: 0, matched: 0, scrolls: 0 } }
    }))
    window.chrome?.runtime?.sendMessage({ type: 'START_SCAN', payload: { id, url } })
  }, [])

  const stopScan = useCallback((id: string) => {
    window.chrome?.runtime?.sendMessage({ type: 'STOP_SCAN', payload: { id } })
    setScanStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], isScanning: false }
    }))
  }, [])

  useEffect(() => {
    const listener = (msg: any) => {
      const { groupId, type, payload } = msg
      if (!groupId) return

      switch (type) {
        case 'SCAN_PROGRESS':
          setScanStates((prev) => ({
            ...prev,
            [groupId]: {
              ...prev[groupId],
              progress: payload.progress || 0,
              stats: {
                total: payload.total || 0,
                matched: payload.matched || 0,
                scrolls: payload.scrolls || 0
              }
            }
          }))
          break
        case 'SCAN_DONE':
          setScanStates((prev) => ({
            ...prev,
            [groupId]: { ...prev[groupId], isScanning: false, progress: 100 }
          }))
          onScanDone?.(groupId, payload.results || [])
          break
        case 'SCAN_ERROR':
          setScanStates((prev) => ({
            ...prev,
            [groupId]: { ...prev[groupId], isScanning: false, progress: 0 }
          }))
          console.error(`Scan error for group ${groupId}:`, payload)
          break
      }
    }

    window.chrome?.runtime?.onMessage.addListener(listener)
    return () => window.chrome?.runtime?.onMessage.removeListener(listener)
  }, [onScanDone])

  return { scanStates, startScan, stopScan }
}
