export type EmailStatus = 'sent' | 'opened' | 'replied' | 'failed'

export interface Email {
  id: string
  recipient: {
    name: string
    email: string
    avatar?: string
  }
  subject: string
  preview: string
  body: string
  status: EmailStatus
  sentAt: Date
  openedAt?: Date
  repliedAt?: Date
  attachments?: {
    name: string
    size: string
  }[]
}
