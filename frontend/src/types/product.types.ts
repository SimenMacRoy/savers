export type Department =
  | 'MEN' | 'WOMEN' | 'CHILDREN' | 'SHOES' | 'BOOKS'
  | 'JEWELRY' | 'BEDDING' | 'FURNITURE' | 'HOUSEHOLD' | 'OTHER'

export type TagColor = 'SILVER_S' | 'PURPLE_P' | 'BLUE_B' | 'GREEN_G' | 'ORANGE_O' | 'YELLOW_Y'

export type ProductCondition = 'EXCELLENT' | 'GOOD' | 'FAIR'

export type ProductStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'REMOVED'

export type SizeType = 'CLOTHING' | 'SHOE_MENS' | 'SHOE_WOMENS' | 'SHOE_KIDS' | 'N_A'

export interface ProductDTO {
  id: string
  sku: string
  titleFr: string
  titleEn: string
  descriptionFr?: string
  descriptionEn?: string
  department: Department
  category: string
  price: number
  tagColor: TagColor
  tagDayAdded: string
  employeeMatricule?: string
  size?: string
  sizeType: SizeType
  condition: ProductCondition
  status: ProductStatus
  videoUrl?: string
  thumbnailUrl?: string
  isOnlineOnly: boolean
  viewCount: number
  addedAt: string
  createdAt: string
  // Computed fields from discount engine
  discountPercent?: number
  discountedPrice?: number
  isOnSaleToday?: boolean
}

export interface ProductFilters {
  department?: Department
  category?: string
  size?: string
  tagColor?: TagColor
  minPrice?: number
  maxPrice?: number
  condition?: ProductCondition
  onSaleToday?: boolean
  search?: string
  sortBy?: 'newest' | 'priceLow' | 'priceHigh' | 'discount'
}
