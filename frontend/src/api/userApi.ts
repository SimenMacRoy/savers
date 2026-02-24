import api from './axiosInstance'
import type { UserDTO, AddressDTO, UserProfileUpdateRequest } from '@/types/user.types'
import type { ApiResponse, PagedResponse } from '@/types/api.types'

export const userApi = {
  getProfile: () =>
    api.get<ApiResponse<UserDTO>>('/api/users/me'),

  updateProfile: (data: UserProfileUpdateRequest) =>
    api.put<ApiResponse<UserDTO>>('/api/users/me', data),

  getAddresses: () =>
    api.get<ApiResponse<AddressDTO[]>>('/api/users/me/addresses'),

  addAddress: (data: AddressDTO) =>
    api.post<ApiResponse<AddressDTO>>('/api/users/me/addresses', data),

  deleteAddress: (id: string) =>
    api.delete<ApiResponse<void>>(`/api/users/me/addresses/${id}`),

  // ─── Admin ───────────────────────────────────────────────────────────────────
  getAllUsers: (params?: Record<string, unknown>) =>
    api.get<ApiResponse<PagedResponse<UserDTO>>>('/api/admin/users', { params }),
}
