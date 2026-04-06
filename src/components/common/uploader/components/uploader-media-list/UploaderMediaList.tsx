import { FC } from 'react'
import { cn } from '@/utils/ui'
import Image from '@/components/ui/image'
import { XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useUploaderContext } from '../../lib/hooks'
import { formatBytes } from '@/utils/file'
import pdfIcon from '../../assets/pdf.png'

interface UploaderMediaListProps {
  className?: string
}

const UploaderMediaList: FC<UploaderMediaListProps> = (props) => {
  const { className } = props

  // Hooks
  const { fileList, handleDeleteFile } = useUploaderContext()

  return (
    <div className={cn('flex flex-col flex-wrap gap-4', className)}>
      {fileList.map((file, index) => {
        return (
          <div key={`${file.name}-${index}`} className='p-4'>
            <div className='flex items-center gap-2.5'>
              {/* File Icon */}
              <div className='shrink-0'>
                {file.preview && file.type.startsWith('image/') ? (
                  <Image src={file.preview} alt={file.name} className='size-12 border object-cover' />
                ) : (
                  <Image src={pdfIcon} alt='PDF Icon' className='my-auto aspect-square size-10' />
                )}
              </div>

              {/* File Info */}
              <div className='min-w-0 flex-1'>
                <div className='mt-0.75 flex items-center justify-between'>
                  <p className='inline-flex flex-col justify-center gap-1 truncate font-medium'>
                    <span className='max-w-50 truncate text-sm'>{file.name}</span>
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
    </div>
  )
}

export default UploaderMediaList
