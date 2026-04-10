'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/ui'
import { Plus, Play, Pause, Trash2, RefreshCw, CheckCircle, XCircle, Loader2 } from 'lucide-react'
import { mockRadarGroups, mockScanLogs } from '@/data/radar'
import { RadarGroup, ScanLog } from '@/types/radar'
import { Card, CardContent } from '@/components/ui/card'
import { useMultiScanner } from '@/hooks/use-multi-scanner'
import { Progress } from '@/components/ui/progress'
import { AddGroupDialog } from './components'

export default function RadarPage() {
  // States
  const [groups, setGroups] = useState<RadarGroup[]>(mockRadarGroups)
  const [logs, setLogs] = useState<ScanLog[]>(mockScanLogs)
  const [newGroupUrl, setNewGroupUrl] = useState('')

  // Multi-scanner hook
  const { scanStates, startScan } = useMultiScanner((groupId, results) => {
    // Update group last scanned time
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              lastScanned: new Date().toLocaleString('vi-VN'),
              jobCount: results.length
            }
          : g
      )
    )

    // Add success log
    const group = groups.find((g) => g.id === groupId)
    if (group) {
      setLogs((prev) => [
        {
          id: Date.now().toString(),
          groupName: group.name,
          timestamp: new Date().toLocaleString('vi-VN'),
          status: 'success',
          message: `Scanned ${results.length} jobs successfully`
        },
        ...prev
      ])
    }
  })

  const handleAddGroup = () => {
    if (!newGroupUrl.trim()) return
    const newGroup: RadarGroup = {
      id: Date.now().toString(),
      name: `Group ${groups.length + 1}`,
      url: newGroupUrl,
      status: 'active',
      lastScanned: 'Never',
      jobCount: 0
    }
    setGroups([...groups, newGroup])
    setNewGroupUrl('')
  }

  const handleScanNow = (group: RadarGroup) => {
    // Add starting log
    setLogs((prev) => [
      {
        id: Date.now().toString(),
        groupName: group.name,
        timestamp: new Date().toLocaleString('vi-VN'),
        status: 'running',
        message: 'Starting scan...'
      },
      ...prev
    ])

    // Start scan
    startScan(group.id, group.url)
  }

  const toggleStatus = (id: string) => {
    setGroups(groups.map((g) => (g.id === id ? { ...g, status: g.status === 'active' ? 'paused' : 'active' } : g)))
  }

  const deleteGroup = (id: string) => {
    setGroups(groups.filter((g) => g.id !== id))
  }

  // Get scan state for a group
  const getScanState = (groupId: string) => {
    return scanStates[groupId] || { progress: 0, isScanning: false, stats: { total: 0, matched: 0, scrolls: 0 } }
  }

  return (
    <div className='space-y-6 p-6'>
      <div className='grid gap-6 lg:grid-cols-3'>
        {/* Groups Table */}
        <section className='space-y-6 lg:col-span-2'>
          <AddGroupDialog />
          <Card className='rounded-none border-slate-200 bg-gradient-to-br from-white to-slate-100 transition-colors hover:border-blue-400/30'>
            <CardContent>
              <h2 className='mb-4 text-lg font-semibold'>Active Groups</h2>
              <div className='border-border overflow-x-auto border'>
                <table className='w-full text-sm'>
                  <thead>
                    <tr className='border-border bg-muted/50 border-b'>
                      <th className='text-muted-foreground px-4 py-3 text-left font-medium'>Group Name</th>
                      <th className='text-muted-foreground hidden px-4 py-3 text-left font-medium md:table-cell'>
                        URL
                      </th>
                      <th className='text-muted-foreground px-4 py-3 text-left font-medium'>Status</th>
                      <th className='text-muted-foreground hidden px-4 py-3 text-left font-medium sm:table-cell'>
                        Last Scanned
                      </th>
                      <th className='text-muted-foreground px-4 py-3 text-right font-medium'>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {groups.map((group, index) => {
                      const scanState = getScanState(group.id)
                      return (
                        <tr
                          key={group.id}
                          className={cn(
                            'border-border hover:bg-muted/30 border-b transition-colors last:border-b-0',
                            index % 2 === 0 && 'bg-background',
                            index % 2 === 1 && 'bg-muted/10'
                          )}
                        >
                          <td className='px-4 py-4'>
                            <div>
                              <span className='font-medium'>{group.name}</span>
                              <p className='text-muted-foreground mt-0.5 text-xs'>{group.jobCount} jobs</p>
                              {scanState.isScanning && (
                                <div className='mt-2'>
                                  <div className='mb-1 flex items-center justify-between text-xs'>
                                    <span className='text-muted-foreground'>
                                      {scanState.stats.matched}/{scanState.stats.total} posts
                                    </span>
                                    <span className='text-muted-foreground'>{scanState.progress}%</span>
                                  </div>
                                  <Progress value={scanState.progress} className='h-1' />
                                </div>
                              )}
                            </div>
                          </td>
                          <td className='hidden px-4 py-4 md:table-cell'>
                            <span className='text-muted-foreground block max-w-48 truncate font-mono text-xs'>
                              {group.url}
                            </span>
                          </td>
                          <td className='px-4 py-4'>
                            <span
                              className={cn(
                                'inline-flex items-center border px-2 py-1 text-xs font-medium',
                                scanState.isScanning
                                  ? 'border-blue-500 bg-blue-500/10 text-blue-500'
                                  : group.status === 'active'
                                    ? 'border-success bg-success/10 text-success'
                                    : 'border-muted-foreground bg-muted/50 text-muted-foreground'
                              )}
                            >
                              {scanState.isScanning ? 'Scanning' : group.status === 'active' ? 'Active' : 'Paused'}
                            </span>
                          </td>
                          <td className='hidden px-4 py-4 sm:table-cell'>
                            <span className='text-muted-foreground font-mono text-xs'>{group.lastScanned}</span>
                          </td>
                          <td className='px-4 py-4'>
                            <div className='flex items-center justify-end gap-1'>
                              <button
                                className='hover:bg-muted p-2 transition-colors disabled:opacity-50'
                                onClick={() => handleScanNow(group)}
                                disabled={scanState.isScanning}
                                title='Scan Now'
                              >
                                {scanState.isScanning ? (
                                  <Loader2 className='h-4 w-4 animate-spin' />
                                ) : (
                                  <RefreshCw className='h-4 w-4' />
                                )}
                              </button>
                              <button
                                className='hover:bg-muted p-2 transition-colors disabled:opacity-50'
                                onClick={() => toggleStatus(group.id)}
                                disabled={scanState.isScanning}
                                title={group.status === 'active' ? 'Pause' : 'Resume'}
                              >
                                {group.status === 'active' ? (
                                  <Pause className='h-4 w-4' />
                                ) : (
                                  <Play className='h-4 w-4' />
                                )}
                              </button>
                              <button
                                className='hover:bg-muted hover:text-destructive p-2 transition-colors disabled:opacity-50'
                                onClick={() => deleteGroup(group.id)}
                                disabled={scanState.isScanning}
                                title='Delete'
                              >
                                <Trash2 className='h-4 w-4' />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Scan Logs Panel */}
        <Card className='rounded-none border-slate-200 bg-gradient-to-br from-white to-slate-100 transition-colors hover:border-blue-400/30'>
          <CardContent>
            <h2 className='mb-4 text-lg font-semibold'>Scan Logs</h2>
            <div className='border-border border'>
              <div className='max-h-96 overflow-y-auto'>
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className='border-border hover:bg-muted/30 border-b px-4 py-3 transition-colors last:border-b-0'
                  >
                    <div className='flex items-start justify-between gap-2'>
                      <div className='min-w-0 flex-1'>
                        <p className='text-muted-foreground font-mono text-xs'>{log.timestamp}</p>
                        <p className='mt-1 truncate text-sm font-medium'>{log.groupName}</p>
                        <p className='text-muted-foreground mt-0.5 text-xs'>{log.message}</p>
                      </div>
                      <div className='flex-shrink-0'>
                        {log.status === 'success' && <CheckCircle className='text-success h-4 w-4' />}
                        {log.status === 'failed' && <XCircle className='text-destructive h-4 w-4' />}
                        {log.status === 'running' && <Loader2 className='text-muted-foreground h-4 w-4 animate-spin' />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
