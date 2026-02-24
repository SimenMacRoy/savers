import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Package, Plus, Pencil, Trash2, Upload, X,
  ChevronLeft, ChevronRight, Search
} from 'lucide-react'
import {
  useProducts, useCreateProduct, useUpdateProduct,
  useDeleteProduct, useUploadThumbnail
} from '@/hooks/useProducts'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Alert } from '@/components/ui/Alert'
import { Spinner } from '@/components/ui/Spinner'
import { tagColorLabels, colors } from '@/styles/tokens'
import type { ProductDTO } from '@/types/product.types'
import { cn } from '@/utils/cn'

const DEPARTMENTS = ['MEN','WOMEN','CHILDREN','SHOES','BOOKS','JEWELRY','BEDDING','FURNITURE','HOUSEHOLD','OTHER']
const TAG_COLORS  = ['SILVER_S','PURPLE_P','BLUE_B','GREEN_G','ORANGE_O','YELLOW_Y']
const CONDITIONS  = ['EXCELLENT','GOOD','FAIR']
const SIZE_TYPES  = ['CLOTHING','SHOE_MENS','SHOE_WOMENS','SHOE_KIDS','N_A']

const productSchema = z.object({
  titleFr:    z.string().min(2).max(200),
  titleEn:    z.string().min(2).max(200),
  descriptionFr: z.string().max(2000).optional(),
  descriptionEn: z.string().max(2000).optional(),
  department: z.string().min(1),
  category:   z.string().min(1).max(60),
  price:      z.coerce.number().positive().max(9999),
  tagColor:   z.string().min(1),
  tagDayAdded: z.string().min(1),
  employeeMatricule: z.string().max(10).optional(),
  size:       z.string().max(20).optional(),
  sizeType:   z.string().min(1),
  condition:  z.string().min(1),
  isOnlineOnly: z.boolean().default(false),
})

type ProductFormValues = z.infer<typeof productSchema>

const PAGE_SIZE = 20

export default function AdminProductsPage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('fr') ? 'fr' : 'en'

  const [page, setPage]             = useState(0)
  const [search, setSearch]         = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [modalOpen, setModalOpen]   = useState(false)
  const [editing, setEditing]       = useState<ProductDTO | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ProductDTO | null>(null)
  const [uploadTarget, setUploadTarget] = useState<ProductDTO | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)

  const { data, isLoading } = useProducts({ search, page, pageSize: PAGE_SIZE })
  const createProduct = useCreateProduct()
  const updateProduct = useUpdateProduct()
  const deleteProduct = useDeleteProduct()
  const uploadThumb   = useUploadThumbnail()

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } =
    useForm<ProductFormValues>({ resolver: zodResolver(productSchema) })

  const products   = data?.content ?? []
  const totalPages = data?.totalPages ?? 0

  function openCreate() {
    setEditing(null)
    reset({
      titleFr: '', titleEn: '', department: 'MEN', category: '',
      price: 0, tagColor: 'SILVER_S', tagDayAdded: new Date().toISOString().slice(0, 10),
      sizeType: 'N_A', condition: 'GOOD', isOnlineOnly: false,
    })
    setServerError(null)
    setModalOpen(true)
  }

  function openEdit(p: ProductDTO) {
    setEditing(p)
    reset({
      titleFr: p.titleFr, titleEn: p.titleEn,
      descriptionFr: p.descriptionFr ?? '', descriptionEn: p.descriptionEn ?? '',
      department: p.department, category: p.category,
      price: Number(p.price), tagColor: p.tagColor,
      tagDayAdded: p.tagDayAdded,
      employeeMatricule: p.employeeMatricule ?? '',
      size: p.size ?? '', sizeType: p.sizeType, condition: p.condition,
      isOnlineOnly: p.isOnlineOnly,
    })
    setServerError(null)
    setModalOpen(true)
  }

  async function onSubmit(values: ProductFormValues) {
    setServerError(null)
    try {
      if (editing) {
        await updateProduct.mutateAsync({ id: editing.id, payload: values as any })
      } else {
        await createProduct.mutateAsync(values as any)
      }
      setModalOpen(false)
    } catch {
      setServerError(t('errors.serverError'))
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    await deleteProduct.mutateAsync(deleteTarget.id)
    setDeleteTarget(null)
  }

  async function handleThumbnailUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!uploadTarget || !e.target.files?.[0]) return
    await uploadThumb.mutateAsync({ id: uploadTarget.id, file: e.target.files[0] })
    setUploadTarget(null)
    e.target.value = ''
  }

  return (
    <div className="container section">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Package className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-black text-gray-900">{t('admin.products')}</h1>
          {data && (
            <Badge variant="outline">{data.totalElements}</Badge>
          )}
        </div>
        <Button onClick={openCreate} size="sm">
          <Plus className="h-4 w-4 mr-1.5" />
          {lang === 'fr' ? 'Ajouter un article' : 'Add product'}
        </Button>
      </div>

      {/* Search bar */}
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          placeholder={t('common.search')}
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && (setSearch(searchInput), setPage(0))}
        />
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="flex justify-center py-20"><Spinner size="lg" /></div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 font-semibold">
              <tr>
                <th className="px-4 py-3 text-left w-16" />
                <th className="px-4 py-3 text-left">{lang === 'fr' ? 'Titre' : 'Title'}</th>
                <th className="px-4 py-3 text-left hidden md:table-cell">SKU</th>
                <th className="px-4 py-3 text-left hidden lg:table-cell">{t('shop.filters.department')}</th>
                <th className="px-4 py-3 text-left">{lang === 'fr' ? 'Prix' : 'Price'}</th>
                <th className="px-4 py-3 text-left hidden sm:table-cell">{t('shop.filters.tagColor')}</th>
                <th className="px-4 py-3 text-left hidden md:table-cell">{lang === 'fr' ? 'État' : 'Status'}</th>
                <th className="px-4 py-3 text-right">{lang === 'fr' ? 'Actions' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-gray-400">
                    {t('common.noResults')}
                  </td>
                </tr>
              ) : products.map(p => {
                const title  = lang === 'fr' ? p.titleFr : p.titleEn
                const tagHex = colors.tag[p.tagColor as keyof typeof colors.tag]
                return (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div
                        className="h-10 w-10 rounded-lg bg-gray-100 overflow-hidden cursor-pointer relative group"
                        onClick={() => setUploadTarget(p)}
                        title={lang === 'fr' ? 'Changer photo' : 'Change photo'}
                      >
                        {p.thumbnailUrl ? (
                          <img src={p.thumbnailUrl} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-300">
                            <Package className="h-5 w-5" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Upload className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-gray-900 line-clamp-1">{title}</span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell font-mono text-gray-500">{p.sku}</td>
                    <td className="px-4 py-3 hidden lg:table-cell text-gray-600">
                      {t(`shop.departments.${p.department}`)}
                    </td>
                    <td className="px-4 py-3 font-bold text-gray-900">
                      {Number(p.price).toFixed(2)} $
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                        style={{ backgroundColor: tagHex }}
                      >
                        {tagColorLabels[p.tagColor]?.[lang]}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <Badge
                        variant={p.status === 'AVAILABLE' ? 'success' : p.status === 'SOLD' ? 'destructive' : 'warning'}
                      >
                        {p.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEdit(p)}
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
                          title={t('common.edit')}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(p)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors"
                          title={t('common.delete')}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(p => p - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-gray-600">{page + 1} / {totalPages}</span>
          <Button variant="outline" size="sm" disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* ─── Create / Edit Modal ─── */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-black text-gray-900">
                {editing
                  ? (lang === 'fr' ? 'Modifier l\'article' : 'Edit product')
                  : (lang === 'fr' ? 'Nouvel article' : 'New product')}
              </h2>
              <button onClick={() => setModalOpen(false)} className="p-1 rounded-lg hover:bg-gray-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              {serverError && <Alert variant="error">{serverError}</Alert>}

              <div className="grid grid-cols-2 gap-4">
                <Input label="Titre (FR)" error={errors.titleFr?.message} {...register('titleFr')} />
                <Input label="Title (EN)" error={errors.titleEn?.message} {...register('titleEn')} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Description (FR)</label>
                  <textarea
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                    {...register('descriptionFr')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Description (EN)</label>
                  <textarea
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                    {...register('descriptionEn')}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t('shop.filters.department')}</label>
                  <select className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20" {...register('department')}>
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{t(`shop.departments.${d}`)}</option>)}
                  </select>
                </div>
                <Input label={t('shop.filters.category')} error={errors.category?.message} {...register('category')} />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Input label={lang === 'fr' ? 'Prix ($)' : 'Price ($)'} type="number" step="0.01" error={errors.price?.message} {...register('price')} />
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t('shop.filters.tagColor')}</label>
                  <select className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20" {...register('tagColor')}>
                    {TAG_COLORS.map(tc => <option key={tc} value={tc}>{tagColorLabels[tc]?.[lang]}</option>)}
                  </select>
                </div>
                <Input label={lang === 'fr' ? 'Date étiquette' : 'Tag date'} type="date" {...register('tagDayAdded')} />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t('shop.filters.condition')}</label>
                  <select className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20" {...register('condition')}>
                    {CONDITIONS.map(c => <option key={c} value={c}>{t(`shop.conditions.${c}`)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{lang === 'fr' ? 'Type taille' : 'Size type'}</label>
                  <select className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20" {...register('sizeType')}>
                    {SIZE_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <Input label={t('product.size')} {...register('size')} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input label={lang === 'fr' ? 'Matricule employé' : 'Employee matricule'} {...register('employeeMatricule')} />
                <label className="flex items-center gap-2 cursor-pointer mt-6">
                  <input type="checkbox" className="h-4 w-4 accent-primary" {...register('isOnlineOnly')} />
                  <span className="text-sm text-gray-700">{lang === 'fr' ? 'En ligne seulement' : 'Online only'}</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
                  {t('common.cancel')}
                </Button>
                <Button type="submit" isLoading={isSubmitting}>
                  {editing ? t('common.save') : (lang === 'fr' ? 'Créer' : 'Create')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── Delete confirmation ─── */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
            <Trash2 className="h-10 w-10 text-red-500 mx-auto mb-3" />
            <h3 className="text-lg font-black mb-2">
              {lang === 'fr' ? 'Supprimer l\'article ?' : 'Delete product?'}
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              {lang === 'fr' ? deleteTarget.titleFr : deleteTarget.titleEn}
            </p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setDeleteTarget(null)}>
                {t('common.cancel')}
              </Button>
              <Button variant="destructive" className="flex-1" onClick={confirmDelete} isLoading={deleteProduct.isPending}>
                {t('common.delete')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Hidden file input for thumbnail upload ─── */}
      <input
        id="thumb-upload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleThumbnailUpload}
        onClick={e => { (e.target as HTMLInputElement).value = '' }}
      />
      {uploadTarget && (() => {
        const el = document.getElementById('thumb-upload') as HTMLInputElement | null
        if (el) el.click()
        return null
      })()}
    </div>
  )
}
