import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

import { useForm } from 'react-hook-form'
import { AddGroupFormValues } from './lib/types'
import { ADD_GROUP_FORM_DEFAULT_VALUES, ADD_GROUP_FORM_SCHEMA } from './lib/constants'
import { useGroupControllerUpsertGroup } from '@/api/endpoints/groups'
import { toast } from 'sonner'
import { useState } from 'react'

export const AddGroupDialog = () => {
  const [open, setOpen] = useState(false)

  const form = useForm<AddGroupFormValues>({
    defaultValues: ADD_GROUP_FORM_DEFAULT_VALUES
  })

  const upsertGroupMutation = useGroupControllerUpsertGroup()

  const onSubmit = async (values: AddGroupFormValues) => {
    try {
      // Manual validation
      const result = ADD_GROUP_FORM_SCHEMA.safeParse(values)
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors
        if (errors.name) {
          form.setError('name', { message: errors.name[0] })
        }
        if (errors.link) {
          form.setError('link', { message: errors.link[0] })
        }
        return
      }

      await upsertGroupMutation.mutateAsync({
        data: {
          name: values.name,
          url: values.link,
          platform: 'facebook'
        }
      })

      toast.success('Thêm nhóm thành công!')
      form.reset()
      setOpen(false)
    } catch (error) {
      toast.error('Thêm nhóm thất bại!')
      console.error('Failed to add group:', error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className='rounded-none'>Add Group</Button>
      </DialogTrigger>

      <DialogContent className='rounded-none border border-gray-200 p-0'>
        <DialogHeader className='border-b border-gray-200 px-4 py-3'>
          <DialogTitle className='text-sm font-medium'>Add Group</DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4 px-4 py-4'>
          {/* Group Name */}
          <div className='space-y-1'>
            <label className='text-xs text-gray-500'>Group Name</label>

            <Input {...form.register('name')} className='rounded-none' />

            {form.formState.errors.name && <p className='text-xs text-red-500'>{form.formState.errors.name.message}</p>}
          </div>

          {/* Group Link */}
          <div className='space-y-1'>
            <label className='text-xs text-gray-500'>Group Link</label>

            <Input {...form.register('link')} className='rounded-none' />

            {form.formState.errors.link && <p className='text-xs text-red-500'>{form.formState.errors.link.message}</p>}
          </div>

          {/* Actions */}
          <div className='flex justify-end gap-2 border-t border-gray-200 pt-2'>
            <Button type='button' variant='ghost' className='rounded-none' onClick={() => setOpen(false)}>
              Cancel
            </Button>

            <Button type='submit' className='rounded-none' disabled={upsertGroupMutation.isPending}>
              {upsertGroupMutation.isPending ? 'Đang lưu...' : 'Save'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddGroupDialog
