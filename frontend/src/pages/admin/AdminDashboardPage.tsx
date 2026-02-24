import { useTranslation } from 'react-i18next'
import { BarChart2, Users, ShoppingBag, MessageCircle, Tag } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'

const kpiItems = [
  { key: 'salesToday',    icon: BarChart2,    value: '$0',  color: 'text-primary' },
  { key: 'newMembers',    icon: Users,        value: '0',   color: 'text-blue-600' },
  { key: 'activeListings',icon: ShoppingBag,  value: '0',  color: 'text-green-600' },
  { key: 'openTickets',   icon: MessageCircle,value: '0',  color: 'text-yellow-600' },
  { key: 'todayDiscount', icon: Tag,          value: '50%', color: 'text-purple-600' },
]

export default function AdminDashboardPage() {
  const { t } = useTranslation()

  return (
    <div className="container section">
      <h1 className="text-2xl font-black text-gray-900 mb-8">
        {t('admin.dashboard')}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {kpiItems.map((kpi) => {
          const Icon = kpi.icon
          return (
            <Card key={kpi.key}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`h-5 w-5 ${kpi.color}`} />
                </div>
                <p className="text-2xl font-black text-gray-900">{kpi.value}</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">
                  {t(`admin.kpi.${kpi.key}`)}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h2 className="font-bold text-gray-900 mb-4">Recent Orders</h2>
            <p className="text-gray-400 text-sm">Order management coming in Phase 3.</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h2 className="font-bold text-gray-900 mb-4">Sales Chart (last 7 days)</h2>
            <p className="text-gray-400 text-sm">Charts coming in Phase 4.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
