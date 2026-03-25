import { Uploader } from '@/components/common'

const UploadCVSection = () => {
  return (
    <Uploader
      value={[]}
      onChange={() => {}}
      maxFiles={1}
      maxSize={50 * 1024 * 1024}
      accept={{
        'image/*': []
      }}
    >
      <Uploader.DropZone>
        <Uploader.Placeholder />
      </Uploader.DropZone>
    </Uploader>
  )
}

export default UploadCVSection
