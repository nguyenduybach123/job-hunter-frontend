import { FC, useEffect, useState } from 'react'
import { CloudUploadIcon, CheckCircle2Icon, AlertCircleIcon, FileIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AnimatePresence, motion } from 'motion/react'
import { useStorage } from '@/hooks'
import { convertFileToBase64 } from '@/utils/file'
import { useCvControllerUploadCv } from '@/api/endpoints/cv'
import { USERID_DEMO } from '@/constants/user'

type UploadState = 'idle' | 'uploading' | 'success' | 'error'

interface UploadCVDialogProps {
  onSuccess?: (file: File) => void
}

const UploadCVDialog: FC<UploadCVDialogProps> = ({ onSuccess }) => {
  // States
  const [isOpen, setIsOpen] = useState(true)
  const [isDragOver, setIsDragOver] = useState(false)
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [uploadState, setUploadState] = useState<UploadState>('idle')

  // Mutations
  const uploadCVMutation = useCvControllerUploadCv()

  // Hooks
  const [userConfig, setUserConfig] = useStorage('user-config', {
    cvFile: null as string | null
  })

  useEffect(() => {
    const loadCVFromStorage = async () => {
      try {
        if (userConfig.cvFile) {
          setIsOpen(false)
        } else {
          setIsOpen(true)
        }
      } catch (error) {
        console.error('Failed to load CV from storage:', error)
      }
    }
    loadCVFromStorage()
  }, [])

  const handleFileSelect = async (file: File) => {
    if (!file) {
      toast.error('No file selected')
      return
    }

    // Validate file type
    if (file.type !== 'application/pdf') {
      setUploadState('error')
      toast.error('Please upload a PDF file')
      setTimeout(() => setUploadState('idle'), 3000)
      return
    }

    // Validate file size (50MB)
    if (file.size > 50 * 1024 * 1024) {
      setUploadState('error')
      toast.error('File size must be less than 50MB')
      setTimeout(() => setUploadState('idle'), 3000)
      return
    }

    setUploadState('uploading')

    try {
      await uploadCVMutation.mutateAsync({
        data: {
          file,
          userId: USERID_DEMO
        }
      })
      setCvFile(file)
      setUserConfig({ cvFile: await convertFileToBase64(file) })
      setUploadState('success')
      toast.success('CV uploaded successfully!')

      onSuccess?.(file)

      setTimeout(() => {
        setIsOpen(false)
        setUploadState('idle')
      }, 1500)
    } catch (error) {
      setUploadState('error')
      toast.error('Failed to upload CV')
      console.error('Upload error:', error)
      setTimeout(() => setUploadState('idle'), 3000)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = () => {
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = e.dataTransfer.files
    if (files?.[0]) {
      handleFileSelect(files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files?.[0]) {
      handleFileSelect(files[0])
    }
  }

  return (
    <Dialog open={isOpen}>
      <DialogContent
        showCloseButton={false}
        className='rounded-none border-0 bg-linear-to-br from-slate-50 via-white to-slate-50 p-8 shadow-2xl sm:max-w-lg'
      >
        <AnimatePresence mode='wait'>
          {uploadState === 'success' ? (
            <motion.div
              key='success'
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className='flex flex-col items-center justify-center gap-4 py-12'
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                className='relative'
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className='absolute inset-0'
                />
                <CheckCircle2Icon className='relative size-16 text-green-500' />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className='text-center'
              >
                <h3 className='text-xl font-semibold text-slate-900'>Upload Complete!</h3>
                <p className='mt-1 text-sm text-slate-600'>{cvFile?.name || 'Your CV has been uploaded'}</p>
              </motion.div>
            </motion.div>
          ) : uploadState === 'error' ? (
            <motion.div
              key='error'
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className='flex flex-col items-center justify-center gap-4 py-8'
            >
              <motion.div animate={{ shake: [0, -5, 5, 0] }} transition={{ duration: 0.5 }}>
                <AlertCircleIcon className='size-16 text-red-500' />
              </motion.div>
              <div className='text-center'>
                <h3 className='text-lg font-semibold text-slate-900'>Upload Failed</h3>
                <p className='mt-1 text-sm text-slate-600'>Please check the file and try again</p>
              </div>
            </motion.div>
          ) : uploadState === 'uploading' ? (
            <motion.div
              key='uploading'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='flex flex-col items-center justify-center gap-4 py-12'
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className='relative'
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className='size-12 rounded-full border-4 border-slate-200 border-t-blue-500'
                />
              </motion.div>
              <div className='text-center'>
                <p className='text-sm font-medium text-slate-900'>Uploading your CV...</p>
                <p className='mt-1 text-xs text-slate-500'>Please wait</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key='idle'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <DialogHeader className='mb-4 text-center'>
                <DialogTitle className='text-2xl'>Upload Your CV</DialogTitle>
                <DialogDescription>Upload a PDF file to your profile. Maximum file size is 50MB.</DialogDescription>
              </DialogHeader>

              <div className='space-y-4'>
                {/* Drop Zone */}
                <motion.div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  animate={{
                    backgroundColor: isDragOver ? 'rgb(226, 232, 240)' : 'rgb(248, 250, 252)',
                    borderColor: isDragOver ? 'rgb(59, 130, 246)' : 'rgb(203, 213, 225)'
                  }}
                  transition={{ duration: 0.2 }}
                  className='relative flex min-h-50 cursor-pointer flex-col items-center justify-center gap-4 overflow-hidden border-2 border-dashed p-8 transition-colors'
                >
                  <input
                    type='file'
                    accept='.pdf'
                    onChange={handleFileInput}
                    className='absolute inset-0 cursor-pointer opacity-0'
                  />

                  <motion.div
                    animate={{ y: isDragOver ? -5 : 0 }}
                    transition={{ duration: 0.2 }}
                    className='flex flex-col items-center justify-center gap-3'
                  >
                    <motion.div animate={{ scale: isDragOver ? 1.1 : 1 }} transition={{ duration: 0.2 }}>
                      <CloudUploadIcon className='size-12 text-gray-500' />
                    </motion.div>
                    <div className='text-center'>
                      <p className='font-semibold text-slate-900'>Drag & drop your CV here</p>
                      <p className='mt-1 text-sm text-slate-600'>or click to browse</p>
                    </div>
                  </motion.div>

                  {/* Animated background effect */}
                  <motion.div
                    animate={{
                      opacity: isDragOver ? 0.1 : 0,
                      scale: isDragOver ? 1 : 0.8
                    }}
                    transition={{ duration: 0.3 }}
                    className='absolute inset-0 -z-10 bg-blue-50'
                  />
                </motion.div>

                {/* File Info */}
                {cvFile && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className='flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 p-4'
                  >
                    <div className='flex items-center gap-3'>
                      <FileIcon className='size-5 flex-shrink-0' />
                      <div className='min-w-0'>
                        <p className='truncate text-sm font-medium text-slate-900'>{cvFile.name}</p>
                        <p className='text-xs text-slate-600'>{(cvFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}

export default UploadCVDialog
