import { z } from 'zod'
import { ADD_GROUP_FORM_SCHEMA } from './constants'

export type AddGroupFormValues = z.infer<typeof ADD_GROUP_FORM_SCHEMA>
