export interface Job {
  id: string
  title: string
  company: string
  location: string
  salary: string
  requirements: string
  description: string
  contactEmail: string
  similarity?: number
  matchPercentage?: number
}
