import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

/** Layout without footer (for auth pages) */
export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-gray">
      <Outlet />
    </div>
  )
}

/** Layout without footer (for admin) */
export function AdminLayout() {
  return (
    <div className="min-h-screen flex">
      {/* Admin sidebar and content handled in admin pages */}
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
