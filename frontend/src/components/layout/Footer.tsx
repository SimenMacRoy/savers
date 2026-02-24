import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-white mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-9 w-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-lg">VV</span>
              </div>
              <div>
                <span className="font-black text-lg block leading-tight">Village des Valeurs</span>
                <span className="text-xs text-white/60 block">Savers Canada</span>
              </div>
            </div>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-white/60 mb-4">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2">
              {[
                { to: '/shop',      label: t('footer.shop') },
                { to: '/donations', label: t('footer.donate') },
                { to: '/stores',    label: t('footer.stores') },
                { to: '/support',   label: t('footer.support') },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-white/60 mb-4">
              {t('footer.legal')}
            </h3>
            <ul className="space-y-2">
              {[
                { to: '/privacy',       label: t('footer.privacy') },
                { to: '/terms',         label: t('footer.terms') },
                { to: '/accessibility', label: t('footer.accessibility') },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/50">
          {t('footer.copyright', { year })}
        </div>
      </div>
    </footer>
  )
}
