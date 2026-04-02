import { Uploader } from '@/components/common'
import { Button } from '@/components/ui/button'

const UploadCVSection = () => {
  return (
    <div>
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
    </div>
  )
}

export default UploadCVSection
