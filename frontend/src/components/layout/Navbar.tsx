import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ShoppingCart, User, Menu, X, Search, ChevronDown, LogOut,
  Settings, Package, Heart
} from 'lucide-react'
import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useCartStore } from '@/store/cartStore'
import { useLogout } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

export function Navbar() {
  const { t, i18n } = useTranslation()
  const { user, isAuthenticated, isEmployee } = useAuthStore()
  const itemCount = useCartStore((s) => s.getItemCount())
  const { mutate: logout } = useLogout()
  const navigate = useNavigate()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const toggleLang = () => {
    const newLang = i18n.language.startsWith('fr') ? 'en' : 'fr'
    i18n.changeLanguage(newLang)
  }

  const currentLang = i18n.language.startsWith('fr') ? 'FR' : 'EN'

  const navLinks = [
    { to: '/shop', label: t('nav.shop') },
    { to: '/donations', label: t('nav.donations') },
    { to: '/stores', label: t('nav.stores') },
    { to: '/support', label: t('nav.support') },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="container">
        <div className="flex items-center justify-between h-16">

          {/* ─── Logo ──────────────────────────────────────────────────── */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="h-9 w-9 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-lg leading-none">VV</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-black text-primary text-lg leading-tight block">
                Village des Valeurs
              </span>
              <span className="text-xs text-gray-500 leading-tight block -mt-0.5">
                Savers Canada
              </span>
            </div>
          </Link>

          {/* ─── Desktop nav ───────────────────────────────────────────── */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn('px-3 py-2 rounded-md text-sm font-semibold transition-colors',
                    isActive
                      ? 'text-primary bg-primary/5'
                      : 'text-gray-700 hover:text-primary hover:bg-gray-50')
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* ─── Right actions ─────────────────────────────────────────── */}
          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors border border-gray-200"
              aria-label="Switch language"
            >
              {currentLang === 'FR' ? 'EN' : 'FR'}
            </button>

            {/* Search */}
            <button
              className="p-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label={t('nav.search') ?? 'Search'}
              onClick={() => navigate('/shop')}
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label={t('nav.cart') ?? 'Cart'}
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {/* User menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-1.5 p-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                >
                  <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary text-xs font-bold">
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </span>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 hidden sm:block" />
                </button>

                {userMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <div
                      className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50"
                      role="menu"
                    >
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-bold text-gray-900">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                      </div>

                      <Link
                        to="/account"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User className="h-4 w-4" /> {t('account.title')}
                      </Link>
                      <Link
                        to="/account/orders"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Package className="h-4 w-4" /> {t('account.orders')}
                      </Link>
                      <Link
                        to="/account/coupons"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Heart className="h-4 w-4" /> {t('account.coupons')}
                      </Link>

                      {isEmployee() && (
                        <Link
                          to="/admin"
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-secondary font-semibold hover:bg-secondary/5 transition-colors"
                          role="menuitem"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <Settings className="h-4 w-4" /> {t('nav.admin')}
                        </Link>
                      )}

                      <hr className="my-1 border-gray-100" />
                      <button
                        onClick={() => { setUserMenuOpen(false); logout() }}
                        className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        role="menuitem"
                      >
                        <LogOut className="h-4 w-4" /> {t('nav.logout')}
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                  {t('nav.login')}
                </Button>
                <Button size="sm" onClick={() => navigate('/register')}>
                  {t('nav.register')}
                </Button>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ─── Mobile menu ─────────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <nav className="container py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn('px-4 py-2.5 rounded-lg text-sm font-semibold',
                    isActive ? 'text-primary bg-primary/5' : 'text-gray-700 hover:bg-gray-50')
                }
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            <hr className="my-2 border-gray-100" />

            <div className="flex items-center gap-2 px-4">
              <button
                onClick={toggleLang}
                className="flex-1 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-lg"
              >
                {currentLang === 'FR' ? 'Switch to English' : 'Passer en français'}
              </button>
            </div>

            {!isAuthenticated && (
              <div className="flex flex-col gap-2 px-4 pt-2">
                <Button
                  variant="outline"
                  onClick={() => { setMobileOpen(false); navigate('/login') }}
                >
                  {t('nav.login')}
                </Button>
                <Button onClick={() => { setMobileOpen(false); navigate('/register') }}>
                  {t('nav.register')}
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
