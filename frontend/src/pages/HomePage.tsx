import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ShoppingBag, Leaf, Truck, Tag } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const categories = [
  { key: 'men',       icon: '👔', href: '/shop?department=MEN' },
  { key: 'women',     icon: '👗', href: '/shop?department=WOMEN' },
  { key: 'children',  icon: '🧸', href: '/shop?department=CHILDREN' },
  { key: 'shoes',     icon: '👟', href: '/shop?department=SHOES' },
  { key: 'books',     icon: '📚', href: '/shop?department=BOOKS' },
  { key: 'jewelry',   icon: '💍', href: '/shop?department=JEWELRY' },
  { key: 'furniture', icon: '🛋️', href: '/shop?department=FURNITURE' },
  { key: 'household', icon: '🏠', href: '/shop?department=HOUSEHOLD' },
]

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <div>
      {/* ─── Hero ──────────────────────────────────────────────────────────────── */}
      <section className="gradient-brand text-white">
        <div className="container py-20 md:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
              <Tag className="h-3.5 w-3.5" />
              Club des Super Aubaines
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 text-balance">
              {t('home.hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-white/85 mb-8 leading-relaxed max-w-xl">
              {t('home.hero.subtitle')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="xl" variant="secondary">
                <Link to="/shop">{t('home.hero.cta')}</Link>
              </Button>
              <Button asChild size="xl" variant="outline"
                className="border-white text-white hover:bg-white/10 hover:text-white">
                <Link to="/shop?onSaleToday=true">{t('home.hero.ctaDeals')}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Category grid ─────────────────────────────────────────────────────── */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="text-2xl font-black text-gray-900 mb-2">
            {t('home.categories.title')}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mt-6">
            {categories.map((cat) => (
              <Link
                key={cat.key}
                to={cat.href}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 text-center group"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-xs font-bold text-gray-700 group-hover:text-primary transition-colors">
                  {t(`home.categories.${cat.key}`)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── New arrivals placeholder ───────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-black text-gray-900">
                {t('home.newArrivals.title')}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {t('home.newArrivals.subtitle')}
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/shop?sortBy=newest">{t('common.viewAll')}</Link>
            </Button>
          </div>
          {/* Product grid will be populated in Phase 2 */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="rounded-xl bg-gray-100 animate-pulse aspect-[3/4]" />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why us ────────────────────────────────────────────────────────────── */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="text-2xl font-black text-gray-900 mb-10 text-center">
            {t('home.whyUs.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Leaf className="h-8 w-8" />, key: 'sustainable' },
              { icon: <Tag className="h-8 w-8" />,  key: 'affordable' },
              { icon: <Truck className="h-8 w-8" />, key: 'delivery' },
            ].map((item) => (
              <div key={item.key} className="text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {t(`home.whyUs.${item.key}.title`)}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {t(`home.whyUs.${item.key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Donation CTA ──────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="bg-secondary rounded-2xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ShoppingBag className="h-6 w-6 text-white/60" />
                <span className="text-white/60 text-sm font-semibold uppercase tracking-wide">
                  Programme de dons
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black mb-3">
                {t('donations.subtitle')}
              </h2>
              <p className="text-white/70 max-w-lg">
                {t('donations.step1')}
              </p>
            </div>
            <Button asChild size="xl" className="shrink-0">
              <Link to="/donations">{t('common.seeMore')}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
