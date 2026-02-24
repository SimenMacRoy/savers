import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { ProductDTO } from '@/types/product.types'

export interface CartItem {
  product: ProductDTO
  priceAtAdd: number
}

interface CartState {
  items: CartItem[]
  couponCode: string | null
  couponDiscount: number

  // Actions
  addItem: (product: ProductDTO) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  applyCoupon: (code: string, discount: number) => void
  removeCoupon: () => void
  getItemCount: () => number
  getSubtotal: () => number
  getTotal: () => number
  hasItem: (productId: string) => boolean
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      couponDiscount: 0,

      addItem: (product) => {
        if (get().hasItem(product.id)) return
        set((state) => ({
          items: [...state.items, {
            product,
            priceAtAdd: product.discountedPrice ?? product.price,
          }],
        }))
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        }))
      },

      clearCart: () => set({ items: [], couponCode: null, couponDiscount: 0 }),

      applyCoupon: (code, discount) => {
        set({ couponCode: code, couponDiscount: discount })
      },

      removeCoupon: () => set({ couponCode: null, couponDiscount: 0 }),

      getItemCount: () => get().items.length,

      getSubtotal: () =>
        get().items.reduce((sum, item) => sum + item.priceAtAdd, 0),

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const coupon = get().couponDiscount
        return Math.max(0, subtotal - coupon)
      },

      hasItem: (productId) =>
        get().items.some((i) => i.product.id === productId),
    }),
    {
      name: 'vdv-cart',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
