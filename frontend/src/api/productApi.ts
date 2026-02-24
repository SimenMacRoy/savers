import api from './axiosInstance'
import type { ApiResponse, PagedResponse } from '@/types/api.types'
import type { ProductDTO, ProductFilters } from '@/types/product.types'

export interface TodayDiscount {
  dayOfWeek: string
  discounts: { tagColor: string; discountPercent: number }[]
}

export interface DiscountSchedule {
  [day: string]: {
    [tagColor: string]: number
  }
}

// ─── Public ─────────────────────────────────────────────────────────────────

export const productApi = {
  list: (filters: ProductFilters & { page?: number; pageSize?: number }) => {
    const params: Record<string, unknown> = {}
    if (filters.department)   params.department  = filters.department
    if (filters.category)     params.category    = filters.category
    if (filters.size)         params.size        = filters.size
    if (filters.tagColor)     params.tagColor    = filters.tagColor
    if (filters.minPrice != null) params.minPrice = filters.minPrice
    if (filters.maxPrice != null) params.maxPrice = filters.maxPrice
    if (filters.condition)    params.condition   = filters.condition
    if (filters.onSaleToday)  params.onSaleToday = filters.onSaleToday
    if (filters.search)       params.search      = filters.search
    if (filters.sortBy)       params.sortBy      = filters.sortBy
    params.page = filters.page ?? 0
    params.size2 = filters.pageSize ?? 24

    return api.get<ApiResponse<PagedResponse<ProductDTO>>>('/api/products', { params })
  },

  getById: (id: string) =>
    api.get<ApiResponse<ProductDTO>>(`/api/products/${id}`),

  getBySku: (sku: string) =>
    api.get<ApiResponse<ProductDTO>>(`/api/products/sku/${sku}`),

  getCategories: (department: string) =>
    api.get<ApiResponse<string[]>>('/api/products/categories', { params: { department } }),

  getTodayDiscounts: () =>
    api.get<ApiResponse<TodayDiscount>>('/api/discounts/today'),

  getDiscountSchedule: () =>
    api.get<ApiResponse<DiscountSchedule>>('/api/discounts/schedule'),
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export interface CreateProductPayload {
  titleFr: string
  titleEn: string
  descriptionFr?: string
  descriptionEn?: string
  department: string
  category: string
  price: number
  tagColor: string
  tagDayAdded: string
  employeeMatricule?: string
  size?: string
  sizeType: string
  condition: string
  isOnlineOnly?: boolean
  videoUrl?: string
}

export interface UpdateProductPayload extends Partial<CreateProductPayload> {
  status?: string
}

export const adminProductApi = {
  create: (payload: CreateProductPayload) =>
    api.post<ApiResponse<ProductDTO>>('/api/admin/products', payload),

  update: (id: string, payload: UpdateProductPayload) =>
    api.put<ApiResponse<ProductDTO>>(`/api/admin/products/${id}`, payload),

  delete: (id: string) =>
    api.delete<ApiResponse<void>>(`/api/admin/products/${id}`),

  uploadThumbnail: (id: string, file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post<ApiResponse<ProductDTO>>(
      `/api/admin/products/${id}/media/thumbnail`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
  },

  uploadVideo: (id: string, file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post<ApiResponse<ProductDTO>>(
      `/api/admin/products/${id}/media/video`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
  },

  deleteThumbnail: (id: string) =>
    api.delete<ApiResponse<ProductDTO>>(`/api/admin/products/${id}/media/thumbnail`),

  deleteVideo: (id: string) =>
    api.delete<ApiResponse<ProductDTO>>(`/api/admin/products/${id}/media/video`),

  upsertDiscount: (payload: { tagColor: string; dayOfWeek: string; discountPercent: number }) =>
    api.put('/api/admin/discounts', payload),

  getAllDiscounts: () =>
    api.get('/api/admin/discounts'),
}
