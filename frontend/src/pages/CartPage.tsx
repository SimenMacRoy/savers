import { useTranslation } from 'react-i18next'
import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { Button } from '@/components/ui/Button'
import { Link } from 'react-router-dom'

export default function CartPage() {
  const { t } = useTranslation()
  const items = useCartStore((s) => s.items)

  return (
    <div className="container section max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <ShoppingCart className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-black text-gray-900">{t('cart.title')}</h1>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-500 mb-2">{t('cart.empty')}</h2>
          <p className="text-gray-400 mb-8">{t('cart.emptyHint')}</p>
          <Button asChild>
            <Link to="/shop">{t('cart.shopNow')}</Link>
          </Button>
        </div>
      ) : (
        <p className="text-gray-400 text-sm">
          Cart + checkout coming in Phase 3. {items.length} item(s) in cart.
        </p>
      )}
    </div>
  )
}
