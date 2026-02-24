import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ShoppingCart, Check, Eye } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/store/cartStore'
import { tagColorLabels, colors } from '@/styles/tokens'
import type { ProductDTO } from '@/types/product.types'
import { cn } from '@/utils/cn'

interface ProductCardProps {
  product: ProductDTO
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { t, i18n } = useTranslation()
  const { addItem, hasItem } = useCartStore()
  const lang = i18n.language.startsWith('fr') ? 'fr' : 'en'

  const title = lang === 'fr' ? product.titleFr : product.titleEn
  const tagLabel = tagColorLabels[product.tagColor]?.[lang] ?? product.tagColor
  const tagHex   = colors.tag[product.tagColor as keyof typeof colors.tag]

  const inCart = hasItem(product.id)
  const isSold = product.status !== 'AVAILABLE'
  const isNew  = (() => {
    const added = new Date(product.addedAt)
    const diff  = (Date.now() - added.getTime()) / (1000 * 60 * 60)
    return diff <= 48
  })()

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    if (!isSold && !inCart) addItem(product)
  }

  return (
    <Link
      to={`/products/${product.id}`}
      className={cn(
        'group block rounded-xl overflow-hidden bg-white border border-gray-100',
        'shadow-card hover:shadow-brand transition-all duration-200 card-hover',
        className
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {product.thumbnailUrl ? (
          <img
            src={product.thumbnailUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <ShoppingCart className="h-12 w-12 text-gray-300" />
          </div>
        )}

        {/* Overlay badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {isNew && (
            <Badge variant="new">{t('product.newArrival')}</Badge>
          )}
          {product.isOnSaleToday && product.discountPercent && product.discountPercent > 0 && (
            <Badge variant="deal">-{product.discountPercent}%</Badge>
          )}
        </div>

        {/* View count */}
        {product.viewCount > 0 && (
          <div className="absolute bottom-2 right-2 flex items-center gap-1 text-white/80 text-xs bg-black/30 rounded-full px-2 py-0.5 backdrop-blur-sm">
            <Eye className="h-3 w-3" />
            {product.viewCount}
          </div>
        )}

        {/* Sold overlay */}
        {isSold && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-800 font-bold text-sm px-3 py-1 rounded-full">
              {t('product.outOfStock')}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        {/* Tag color dot */}
        <div className="flex items-center gap-1.5 mb-1">
          <span
            className="h-2.5 w-2.5 rounded-full flex-shrink-0 ring-1 ring-black/10"
            style={{ backgroundColor: tagHex }}
          />
          <span className="text-xs text-gray-400">{tagLabel}</span>
        </div>

        <p className="text-sm font-semibold text-gray-900 line-clamp-2 mb-2 leading-snug">
          {title}
        </p>

        {/* Price row */}
        <div className="flex items-center justify-between">
          <div>
            {product.isOnSaleToday && product.discountedPrice != null ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-primary font-black text-base">
                  {Number(product.discountedPrice).toFixed(2)} $
                </span>
                <span className="text-gray-400 text-xs line-through">
                  {Number(product.price).toFixed(2)} $
                </span>
              </div>
            ) : (
              <span className="text-gray-900 font-bold text-base">
                {Number(product.price).toFixed(2)} $
              </span>
            )}
          </div>

          <Button
            size="icon"
            variant={inCart ? 'secondary' : 'default'}
            className="h-8 w-8 flex-shrink-0"
            disabled={isSold || inCart}
            onClick={handleAddToCart}
            aria-label={t('product.addToCart')}
          >
            {inCart ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </Link>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden bg-white border border-gray-100 shadow-card">
      <div className="aspect-square bg-gray-200 animate-pulse" />
      <div className="p-3 space-y-2">
        <div className="h-2.5 w-1/3 bg-gray-200 animate-pulse rounded" />
        <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
        <div className="h-4 w-2/3 bg-gray-200 animate-pulse rounded" />
        <div className="h-8 w-full bg-gray-200 animate-pulse rounded" />
      </div>
    </div>
  )
}
