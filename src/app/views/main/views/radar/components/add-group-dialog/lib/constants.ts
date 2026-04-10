import { z } from 'zod'

export const ADD_GROUP_FORM_SCHEMA = z.object({
  name: z.string().min(1, 'Tên nhóm là bắt buộc').max(100, 'Tên nhóm quá dài'),

  link: z.string().min(1, 'Link nhóm là bắt buộc').url('Link không hợp lệ')
})

export const ADD_GROUP_FORM_DEFAULT_VALUES: z.infer<typeof ADD_GROUP_FORM_SCHEMA> = {
  name: '',
  link: ''
}
