import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/api/userApi'
import { Spinner } from '@/components/ui/Spinner'
import { Badge } from '@/components/ui/Badge'

export default function AdminUsersPage() {
  const { t } = useTranslation()

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: () => userApi.getAllUsers({ page: 0, size: 20 }),
  })

  return (
    <div className="container section">
      <h1 className="text-2xl font-black text-gray-900 mb-8">{t('admin.users')}</h1>

      {isLoading && <Spinner />}

      {data?.data.data && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="text-left px-6 py-3">Name</th>
                <th className="text-left px-6 py-3">Email</th>
                <th className="text-left px-6 py-3">Role</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="text-left px-6 py-3">Member #</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.data.data.content.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {user.firstName} {user.lastName}
                  </td>
                  <td className="px-6 py-4 text-gray-500">{user.email}</td>
                  <td className="px-6 py-4">
                    <Badge variant={user.role === 'SUPER_ADMIN' ? 'deal' : 'default'}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={user.active ? 'success' : 'destructive'}>
                      {user.active ? t('common.active') : t('common.inactive')}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-gray-400 font-mono text-xs">
                    {user.membershipNumber}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
