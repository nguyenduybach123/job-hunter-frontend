import { formatDistanceToNow } from 'date-fns'

export const getRelativeTime = (date: Date | number): string => {
  return formatDistanceToNow(date, {
    addSuffix: true
  })
}
