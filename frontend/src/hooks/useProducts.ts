import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { productApi, adminProductApi, type CreateProductPayload, type UpdateProductPayload } from '@/api/productApi'
import type { ProductFilters } from '@/types/product.types'

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters: ProductFilters & { page?: number; pageSize?: number }) =>
    [...productKeys.lists(), filters] as const,
  detail: (id: string) => [...productKeys.all, 'detail', id] as const,
  sku: (sku: string) => [...productKeys.all, 'sku', sku] as const,
  categories: (department: string) => [...productKeys.all, 'categories', department] as const,
  todayDiscounts: () => [...productKeys.all, 'todayDiscounts'] as const,
}

export function useProducts(filters: ProductFilters & { page?: number; pageSize?: number } = {}) {
  return useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => productApi.list(filters).then(r => r.data.data!),
    placeholderData: (prev) => prev,
  })
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productApi.getById(id).then(r => r.data.data!),
    enabled: !!id,
  })
}

export function useProductBySku(sku: string) {
  return useQuery({
    queryKey: productKeys.sku(sku),
    queryFn: () => productApi.getBySku(sku).then(r => r.data.data!),
    enabled: !!sku,
  })
}

export function useCategories(department: string) {
  return useQuery({
    queryKey: productKeys.categories(department),
    queryFn: () => productApi.getCategories(department).then(r => r.data.data!),
    enabled: !!department,
    staleTime: 10 * 60 * 1000,
  })
}

export function useTodayDiscounts() {
  return useQuery({
    queryKey: productKeys.todayDiscounts(),
    queryFn: () => productApi.getTodayDiscounts().then(r => r.data.data!),
    staleTime: 60 * 60 * 1000, // cache for 1 hour
  })
}

// ─── Admin mutations ──────────────────────────────────────────────────────────

export function useCreateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateProductPayload) =>
      adminProductApi.create(payload).then(r => r.data.data!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() })
    },
  })
}

export function useUpdateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateProductPayload }) =>
      adminProductApi.update(id, payload).then(r => r.data.data!),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      queryClient.setQueryData(productKeys.detail(data.id), data)
    },
  })
}

export function useDeleteProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => adminProductApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() })
    },
  })
}

export function useUploadThumbnail() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, file }: { id: string; file: File }) =>
      adminProductApi.uploadThumbnail(id, file).then(r => r.data.data!),
    onSuccess: (data) => {
      queryClient.setQueryData(productKeys.detail(data.id), data)
      queryClient.invalidateQueries({ queryKey: productKeys.lists() })
    },
  })
}

export function useUploadVideo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, file }: { id: string; file: File }) =>
      adminProductApi.uploadVideo(id, file).then(r => r.data.data!),
    onSuccess: (data) => {
      queryClient.setQueryData(productKeys.detail(data.id), data)
    },
  })
}
