// Base API data
export interface BaseResponse<Data> {
  data: Data
  statusCode: number
  message: string
  success: boolean
}

// Query data
export type QueryData<Data = unknown> = BaseResponse<Data>

// Mutation data
export type MutationData<Data = unknown> = BaseResponse<Data>

// Filter Data
export interface FilterData<T> {
  data: T[]
  meta: {
    limit: number
    page: number
    total: number
    totalPages: number
  }
}
