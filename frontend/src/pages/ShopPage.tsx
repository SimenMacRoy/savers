import { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useProducts } from '@/hooks/useProducts'
import { ProductCard, ProductCardSkeleton } from '@/components/product/ProductCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { tagColorLabels, colors } from '@/styles/tokens'
import type { ProductFilters, Department, TagColor, ProductCondition } from '@/types/product.types'
import { cn } from '@/utils/cn'

const DEPARTMENTS: Department[] = [
  'MEN', 'WOMEN', 'CHILDREN', 'SHOES', 'BOOKS',
  'JEWELRY', 'BEDDING', 'FURNITURE', 'HOUSEHOLD', 'OTHER',
]
const TAG_COLORS: TagColor[] = ['SILVER_S', 'PURPLE_P', 'BLUE_B', 'GREEN_G', 'ORANGE_O', 'YELLOW_Y']
const CONDITIONS: ProductCondition[] = ['EXCELLENT', 'GOOD', 'FAIR']
const SORT_OPTIONS = ['newest', 'priceLow', 'priceHigh', 'discount'] as const
const PAGE_SIZE = 24

function useShopFilters() {
  const [params, setParams] = useSearchParams()

  const get = (key: string) => params.get(key) ?? undefined

  const filters: ProductFilters & { page: number; sortBy: string } = {
    department: get('department') as Department | undefined,
    category:   get('category'),
    size:       get('size'),
    tagColor:   get('tagColor') as TagColor | undefined,
    minPrice:   get('minPrice') ? Number(get('minPrice')) : undefined,
    maxPrice:   get('maxPrice') ? Number(get('maxPrice')) : undefined,
    condition:  get('condition') as ProductCondition | undefined,
    onSaleToday: params.get('onSaleToday') === 'true' ? true : undefined,
    search:     get('search'),
    sortBy:     get('sortBy') ?? 'newest',
    page:       Number(get('page') ?? '0'),
  }

  const setFilter = useCallback((key: string, value: string | undefined) => {
    setParams(prev => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      next.delete('page') // reset page on filter change
      return next
    })
  }, [setParams])

  const setPage = useCallback((page: number) => {
    setParams(prev => {
      const next = new URLSearchParams(prev)
      next.set('page', String(page))
      return next
    })
  }, [setParams])

  const clearAll = useCallback(() => setParams(new URLSearchParams()), [setParams])

  const activeCount = [
    filters.department, filters.category, filters.tagColor,
    filters.condition, filters.onSaleToday,
    filters.minPrice, filters.maxPrice,
  ].filter(Boolean).length

  return { filters, setFilter, setPage, clearAll, activeCount }
}

export default function ShopPage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('fr') ? 'fr' : 'en'
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const { filters, setFilter, setPage, clearAll, activeCount } = useShopFilters()
  const { data, isLoading, isFetching } = useProducts({ ...filters, pageSize: PAGE_SIZE })

  const products = data?.content ?? []
  const totalPages = data?.totalPages ?? 0

  return (
    <div className="container section">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-black text-gray-900">{t('shop.title')}</h1>
        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button onClick={clearAll} className="text-sm text-primary hover:underline flex items-center gap-1">
              <X className="h-3.5 w-3.5" />
              {t('shop.clearFilters')}
              <Badge variant="default" className="ml-1">{activeCount}</Badge>
            </button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSidebarOpen(v => !v)}
            className="lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 mr-1.5" />
            {t('shop.filters.title')}
            {activeCount > 0 && <Badge variant="default" className="ml-1.5">{activeCount}</Badge>}
          </Button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Filters sidebar */}
        <aside className={cn(
          'w-64 flex-shrink-0 space-y-6',
          'fixed inset-y-0 left-0 z-40 bg-white p-6 shadow-xl overflow-y-auto transition-transform lg:static lg:shadow-none lg:p-0 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}>
          <div className="flex items-center justify-between lg:hidden">
            <span className="font-bold text-gray-900">{t('shop.filters.title')}</span>
            <button onClick={() => setSidebarOpen(false)}><X className="h-5 w-5" /></button>
          </div>

          {/* Sort */}
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
              {t('shop.filters.sortBy')}
            </label>
            <select
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              value={filters.sortBy}
              onChange={e => setFilter('sortBy', e.target.value)}
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{t(`shop.filters.sort.${opt}`)}</option>
              ))}
            </select>
          </div>

          {/* On sale today */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 rounded accent-primary"
              checked={!!filters.onSaleToday}
              onChange={e => setFilter('onSaleToday', e.target.checked ? 'true' : undefined)}
            />
            <span className="text-sm font-semibold text-gray-700">{t('shop.filters.onSaleToday')}</span>
          </label>

          {/* Department */}
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
              {t('shop.filters.department')}
            </label>
            <select
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              value={filters.department ?? ''}
              onChange={e => setFilter('department', e.target.value || undefined)}
            >
              <option value="">{t('common.filter')}</option>
              {DEPARTMENTS.map(d => (
                <option key={d} value={d}>{t(`shop.departments.${d}`)}</option>
              ))}
            </select>
          </div>

          {/* Tag colors */}
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
              {t('shop.filters.tagColor')}
            </label>
            <div className="space-y-1.5">
              {TAG_COLORS.map(tc => {
                const hex = colors.tag[tc as keyof typeof colors.tag]
                const label = tagColorLabels[tc]?.[lang] ?? tc
                return (
                  <label key={tc} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="tagColor"
                      className="sr-only"
                      checked={filters.tagColor === tc}
                      onChange={() => setFilter('tagColor', filters.tagColor === tc ? undefined : tc)}
                    />
                    <span
                      onClick={() => setFilter('tagColor', filters.tagColor === tc ? undefined : tc)}
                      className={cn(
                        'flex items-center gap-2 w-full px-2.5 py-1.5 rounded-lg text-sm cursor-pointer transition-colors',
                        filters.tagColor === tc
                          ? 'ring-2 ring-offset-1 font-semibold'
                          : 'hover:bg-gray-50'
                      )}
                      style={filters.tagColor === tc ? { ringColor: hex } : {}}
                    >
                      <span className="h-4 w-4 rounded-full ring-1 ring-black/10 flex-shrink-0"
                        style={{ backgroundColor: hex }} />
                      {label}
                    </span>
                  </label>
                )
              })}
              {filters.tagColor && (
                <button
                  className="text-xs text-primary hover:underline mt-1"
                  onClick={() => setFilter('tagColor', undefined)}
                >
                  {t('common.clear')}
                </button>
              )}
            </div>
          </div>

          {/* Condition */}
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
              {t('shop.filters.condition')}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CONDITIONS.map(c => (
                <button
                  key={c}
                  onClick={() => setFilter('condition', filters.condition === c ? undefined : c)}
                  className={cn(
                    'px-3 py-1 rounded-full text-xs font-semibold border transition-colors',
                    filters.condition === c
                      ? 'bg-secondary text-white border-secondary'
                      : 'border-gray-200 text-gray-600 hover:border-secondary hover:text-secondary'
                  )}
                >
                  {t(`shop.conditions.${c}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Price range */}
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
              {t('shop.filters.price')}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min $"
                min={0}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                value={filters.minPrice ?? ''}
                onChange={e => setFilter('minPrice', e.target.value || undefined)}
              />
              <span className="text-gray-400 text-sm">–</span>
              <input
                type="number"
                placeholder="Max $"
                min={0}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                value={filters.maxPrice ?? ''}
                onChange={e => setFilter('maxPrice', e.target.value || undefined)}
              />
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Product grid */}
        <div className="flex-1 min-w-0">
          {/* Results count */}
          {!isLoading && (
            <p className="text-sm text-gray-500 mb-4">
              {data?.totalElements ?? 0} {lang === 'fr' ? 'articles' : 'items'}
              {isFetching && <span className="ml-2 text-primary animate-pulse">…</span>}
            </p>
          )}

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: PAGE_SIZE }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">{t('shop.noProducts')}</p>
              {activeCount > 0 && (
                <Button variant="outline" size="sm" className="mt-4" onClick={clearAll}>
                  {t('shop.clearFilters')}
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={filters.page === 0}
                    onClick={() => setPage(filters.page - 1)}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                    // Show first, last, current ±2
                    const p = i
                    const show =
                      p === 0 || p === totalPages - 1 ||
                      Math.abs(p - filters.page) <= 2
                    if (!show) return null
                    return (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={cn(
                          'h-9 w-9 rounded-lg text-sm font-semibold transition-colors',
                          p === filters.page
                            ? 'bg-primary text-white'
                            : 'text-gray-600 hover:bg-gray-100'
                        )}
                      >
                        {p + 1}
                      </button>
                    )
                  })}

                  <Button
                    variant="outline"
                    size="sm"
                    disabled={filters.page >= totalPages - 1}
                    onClick={() => setPage(filters.page + 1)}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
