export interface ApiResponse<T> {
  success: boolean
  message?: string
  data?: T
  errorCode?: string
  timestamp: string
}

export interface PagedResponse<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  last: boolean
  first: boolean
}

export interface ValidationError {
  success: false
  message: string
  data: Record<string, string>
  errorCode: 'VALIDATION_ERROR'
}
