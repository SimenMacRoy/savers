export type UserRole = 'CUSTOMER' | 'EMPLOYEE' | 'MANAGER' | 'ADMIN' | 'SUPER_ADMIN'
export type Language = 'FR' | 'EN'

export interface UserDTO {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  language: Language
  membershipNumber: string
  memberSince: string
  active: boolean
  emailVerified: boolean
  loyaltyPoints: number
  createdAt: string
  updatedAt: string
}

export interface AddressDTO {
  id?: string
  street: string
  city: string
  province: string
  postalCode: string
  country: string
  isDefault: boolean
}

export interface UserProfileUpdateRequest {
  firstName?: string
  lastName?: string
  language?: Language
}
