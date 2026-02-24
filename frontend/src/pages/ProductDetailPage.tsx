import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ShoppingCart, Check, ChevronLeft, Play, Eye,
  Tag, Ruler, Layers, Hash, Share2
} from 'lucide-react'
import { useProduct } from '@/hooks/useProducts'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Spinner } from '@/components/ui/Spinner'
import { useCartStore } from '@/store/cartStore'
import { tagColorLabels, colors } from '@/styles/tokens'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const lang = i18n.language.startsWith('fr') ? 'fr' : 'en'

  const { data: product, isLoading, isError } = useProduct(id ?? '')
  const { addItem, hasItem } = useCartStore()
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [copied, setCopied] = useState(false)

  if (isLoading) {
    return (
      <div className="container section flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className="container section text-center py-20">
        <p className="text-gray-500 mb-4">{t('errors.notFound')}</p>
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ChevronLeft className="h-4 w-4 mr-1" />
          {t('common.back')}
        </Button>
      </div>
    )
  }

  const title       = lang === 'fr' ? product.titleFr : product.titleEn
  const description = lang === 'fr' ? product.descriptionFr : product.descriptionEn
  const tagLabel    = tagColorLabels[product.tagColor]?.[lang] ?? product.tagColor
  const tagHex      = colors.tag[product.tagColor as keyof typeof colors.tag]
  const inCart      = hasItem(product.id)
  const isSold      = product.status !== 'AVAILABLE'
  const isNew       = (() => {
    const added = new Date(product.addedAt)
    return (Date.now() - added.getTime()) / (1000 * 60 * 60) <= 48
  })()

  function handleShare() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="container section">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/shop" className="hover:text-primary transition-colors">
          {t('shop.title')}
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium line-clamp-1">{title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
        {/* Left: media */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100">
            {videoPlaying && product.videoUrl ? (
              <video
                src={product.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain bg-black"
                onEnded={() => setVideoPlaying(false)}
              />
            ) : product.thumbnailUrl ? (
              <img
                src={product.thumbnailUrl}
                alt={title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <ShoppingCart className="h-24 w-24" />
              </div>
            )}

            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {isNew && <Badge variant="new">{t('product.newArrival')}</Badge>}
              {product.isOnSaleToday && product.discountPercent && product.discountPercent > 0 && (
                <Badge variant="deal">
                  {t('product.todayDeal')} -{product.discountPercent}%
                </Badge>
              )}
            </div>

            {product.viewCount > 0 && (
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-white/80 text-xs bg-black/40 rounded-full px-2.5 py-1 backdrop-blur-sm">
                <Eye className="h-3.5 w-3.5" />
                {product.viewCount}
              </div>
            )}
          </div>

          {product.videoUrl && !videoPlaying && (
            <button
              onClick={() => setVideoPlaying(true)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Play className="h-4 w-4 text-primary" />
              {t('product.watchVideo')}
            </button>
          )}
        </div>

        {/* Right: details */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
              style={{ backgroundColor: tagHex }}
            >
              <Tag className="h-3 w-3" />
              {tagLabel}
            </span>
            {product.isOnSaleToday && (
              <span className="text-xs font-bold text-primary animate-pulse">
                {t('product.discount', { percent: product.discountPercent })}
              </span>
            )}
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2 text-balance">
            {title}
          </h1>

          <p className="text-xs text-gray-400 mb-4 font-mono">
            {t('product.sku')}: {product.sku}
          </p>

          {/* Price */}
          <div className="mb-6">
            {product.isOnSaleToday && product.discountedPrice != null ? (
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-primary">
                  {Number(product.discountedPrice).toFixed(2)} $
                </span>
                <div className="flex flex-col">
                  <span className="text-gray-400 text-lg line-through">
                    {Number(product.price).toFixed(2)} $
                  </span>
                  <span className="text-xs text-primary font-bold">
                    {t('product.discount', { percent: product.discountPercent })}
                  </span>
                </div>
              </div>
            ) : (
              <span className="text-4xl font-black text-gray-900">
                {Number(product.price).toFixed(2)} $
              </span>
            )}
          </div>

          {/* CTA buttons */}
          <div className="flex gap-3 mb-8">
            <Button
              size="lg"
              variant={isSold ? 'outline' : inCart ? 'secondary' : 'default'}
              disabled={isSold || inCart}
              onClick={() => !isSold && !inCart && addItem(product)}
              className="flex-1"
            >
              {isSold ? (
                t('product.outOfStock')
              ) : inCart ? (
                <>
                  <Check className="h-5 w-5 mr-2" />
                  {t('product.alreadyInCart')}
                </>
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {t('product.addToCart')}
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleShare}
              aria-label={t('product.share')}
            >
              {copied ? <Check className="h-5 w-5 text-green-500" /> : <Share2 className="h-5 w-5" />}
            </Button>
          </div>

          {description && (
            <div className="mb-8">
              <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
            </div>
          )}

          {/* Attributes */}
          <div className="border-t border-gray-100 pt-6 space-y-3">
            {([
              {
                icon: <Layers className="h-4 w-4" />,
                label: t('product.condition'),
                value: t(`shop.conditions.${product.condition}`),
              },
              {
                icon: <Tag className="h-4 w-4" />,
                label: t('product.department'),
                value: t(`shop.departments.${product.department}`),
              },
              product.size ? {
                icon: <Ruler className="h-4 w-4" />,
                label: t('product.size'),
                value: product.size,
              } : null,
              {
                icon: <Hash className="h-4 w-4" />,
                label: t('product.sku'),
                value: product.sku,
              },
            ] as const).filter(Boolean).map((attr, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className="text-gray-400">{attr!.icon}</span>
                <span className="text-gray-500 w-28 flex-shrink-0">{attr!.label}</span>
                <span className="font-semibold text-gray-900">{attr!.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
