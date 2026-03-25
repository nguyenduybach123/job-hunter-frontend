import { FC } from 'react'
import { cn } from '@/utils/ui'
import Image from '@/components/ui/image'
import { ExternalLinkIcon, LinkIcon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useUploaderContext } from '../../lib/hooks'
import { Separator } from '@/components/ui/separator'
import { formatBytes } from '@/utils/file'

interface UploaderMediaListProps {
  className?: string
  defaultValues?: string[]
}

const UploaderMediaList: FC<UploaderMediaListProps> = (props) => {
  const { className, defaultValues = [] } = props

  // Hooks
  const { fileList, handleDeleteFile } = useUploaderContext()

  return (
    <div className={cn('flex flex-col flex-wrap gap-4', className)}>
      {fileList.map((file, index) => {
        return (
          <div key={`${file.name}-${index}`} className='border-border bg-card border p-4'>
            <div className='flex items-start gap-2.5'>
              {/* File Icon */}
              <div className='shrink-0'>
                {file.preview && file.type.startsWith('image/') ? (
                  <Image src={file.preview} alt={file.name} className='size-12 border object-cover' />
                ) : (
                  <div className='border-border text-muted-foreground flex size-12 items-center justify-center rounded-lg border'></div>
                )}
              </div>

              {/* File Info */}
              <div className='min-w-0 flex-1'>
                <div className='mt-0.75 flex items-center justify-between'>
                  <p className='inline-flex flex-col justify-center gap-1 truncate font-medium'>
                    <span className='max-w-[200px] truncate text-sm'>{file.name}</span>
                    <span className='text-muted-foreground text-xs'>{formatBytes(file.size)}</span>
                  </p>
                  <div className='flex items-center gap-2'>
                    {/* Remove Button */}
                    <Button
                      onClick={() => handleDeleteFile(file.name)}
                      variant='ghost'
                      size='icon'
                      className='text-muted-foreground size-6 hover:bg-transparent hover:opacity-100'
                    >
                      <XIcon className='size-4' />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      <Separator />

      {defaultValues.length > 0 && (
        <div className='text-muted-foreground text-sm'>Đã tải lên {defaultValues.length} file trước đó.</div>
      )}

      {defaultValues.map((fileUrl, index) => (
        <div key={`${fileUrl}-${index}`} className='group'>
          <a
            target='_blank'
            rel='noopener noreferrer'
            className='border-input bg-card hover:bg-muted flex items-center gap-3 border p-3 transition-colors'
          >
            {/* File Icon Container */}
            <div className='bg-background flex h-10 w-10 shrink-0 items-center justify-center rounded-md border'>
              <LinkIcon className='text-muted-foreground h-4 w-4' />
            </div>

            {/* File Info */}
            <div className='flex min-w-0 flex-1 flex-col gap-0.5'>
              <p className='truncate text-sm leading-none font-medium group-hover:text-blue-600'>
                {fileUrl.split('/').pop()}
              </p>
            </div>

            {/* External Link Indicator */}
            <ExternalLinkIcon className='text-muted-foreground/50 group-hover:text-muted-foreground h-3.5 w-3.5 shrink-0 transition-colors' />
          </a>
        </div>
      ))}
    </div>
  )
}

export default UploaderMediaList
