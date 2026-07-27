'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import type { Session } from '@supabase/supabase-js'
import {
  LogOut,
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react'
import { getSupabaseBrowser, isSupabaseConfigured } from '@/lib/supabase/client'

// ---------- Field / entity configuration ----------

type FieldType = 'text' | 'textarea' | 'number' | 'list' | 'boolean' | 'select' | 'date'

interface FieldDef {
  name: string
  label: string
  type: FieldType
  options?: string[]
  placeholder?: string
}

interface EntityDef {
  table: string
  label: string
  singular: string
  fields: FieldDef[]
  columns: { key: string; label: string }[]
  defaults: Record<string, any>
  orderBy: { column: string; ascending: boolean }
}

const ENTITIES: Record<string, EntityDef> = {
  services: {
    table: 'services',
    label: 'Services',
    singular: 'Service',
    orderBy: { column: 'sort_order', ascending: true },
    columns: [
      { key: 'title', label: 'Service' },
      { key: 'icon', label: 'Icon' },
      { key: 'sort_order', label: 'Order' },
    ],
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' },
      {
        name: 'icon',
        label: 'Icon',
        type: 'select',
        options: ['heart', 'sparkles', 'zap', 'scissors', 'droplet', 'sun', 'activity'],
      },
      { name: 'image', label: 'Image URL', type: 'text', placeholder: 'https://…' },
      { name: 'treatments', label: 'Treatments (one per line)', type: 'list' },
      { name: 'sort_order', label: 'Sort order', type: 'number' },
    ],
    defaults: {
      title: '',
      description: '',
      icon: 'sparkles',
      image: '',
      treatments: [],
      sort_order: 0,
    },
  },
  testimonials: {
    table: 'testimonials',
    label: 'Testimonials',
    singular: 'Testimonial',
    orderBy: { column: 'created_at', ascending: true },
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role' },
      { key: 'rating', label: 'Rating' },
    ],
    fields: [
      { name: 'name', label: 'Patient Name', type: 'text' },
      { name: 'role', label: 'Role / Treatment', type: 'text' },
      { name: 'text', label: 'Testimonial', type: 'textarea' },
      { name: 'rating', label: 'Rating (1–5)', type: 'number' },
    ],
    defaults: { name: '', role: 'Patient', text: '', rating: 5 },
  },
  offers: {
    table: 'offers',
    label: 'Offers',
    singular: 'Offer',
    orderBy: { column: 'created_at', ascending: false },
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'discount', label: 'Discount' },
      { key: 'active', label: 'Active' },
    ],
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'discount', label: 'Discount (e.g. 20% OFF)', type: 'text' },
      { name: 'image', label: 'Image URL', type: 'text', placeholder: 'https://…' },
      { name: 'valid_until', label: 'Valid until', type: 'date' },
      { name: 'active', label: 'Active (visible & notified in app)', type: 'boolean' },
    ],
    defaults: {
      title: '',
      description: '',
      discount: '',
      image: '',
      valid_until: '',
      active: true,
    },
  },
  blog: {
    table: 'blog_posts',
    label: 'Blog',
    singular: 'Blog Post',
    orderBy: { column: 'published_date', ascending: false },
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category' },
      { key: 'published_date', label: 'Date' },
    ],
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'excerpt', label: 'Excerpt', type: 'textarea' },
      { name: 'content', label: 'Content', type: 'textarea' },
      { name: 'author', label: 'Author', type: 'text' },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: ['Skin Care', 'Aesthetics', 'Laser', 'Hair'],
      },
      { name: 'image', label: 'Image URL', type: 'text', placeholder: 'https://…' },
      { name: 'published_date', label: 'Publish date', type: 'date' },
      { name: 'published', label: 'Published (visible on site)', type: 'boolean' },
    ],
    defaults: {
      title: '',
      excerpt: '',
      content: '',
      author: 'Dr. Anushri Pangam',
      category: 'Skin Care',
      image: '',
      published: true,
      published_date: '',
    },
  },
}

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'blog', label: 'Blog' },
  { id: 'offers', label: 'Offers' },
  { id: 'appointments', label: 'Appointments' },
  { id: 'assessments', label: 'Skin Analyses' },
  { id: 'settings', label: 'Settings' },
]

// ============================================================
//  Root component
// ============================================================

export default function AdminDashboard() {
  const supabase = useMemo(() => getSupabaseBrowser(), [])
  const [session, setSession] = useState<Session | null>(null)
  const [checking, setChecking] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (!supabase) {
      setChecking(false)
      return
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setChecking(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
    })
    return () => sub.subscription.unsubscribe()
  }, [supabase])

  // Not configured yet
  if (!isSupabaseConfigured || !supabase) {
    return <NotConfigured />
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50">
        <Loader2 className="animate-spin text-primary-600" size={40} />
      </div>
    )
  }

  if (!session) {
    return <LoginScreen />
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <nav className="glass-effect shadow-soft sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="font-display text-2xl font-bold text-gradient">
            Dermstrata CMS
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-sm text-gray-500">{session.user.email}</span>
            <button
              onClick={() => supabase.auth.signOut()}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-full transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 overflow-x-auto rounded-full bg-white shadow-card p-1.5 w-full sm:w-fit">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap transition ${
                activeTab === tab.id
                  ? 'gradient-primary text-white shadow-glow'
                  : 'text-gray-600 hover:text-primary-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && <Overview onNavigate={setActiveTab} />}
        {activeTab === 'services' && <EntityManager entity={ENTITIES.services} />}
        {activeTab === 'testimonials' && <EntityManager entity={ENTITIES.testimonials} />}
        {activeTab === 'blog' && <EntityManager entity={ENTITIES.blog} />}
        {activeTab === 'offers' && <EntityManager entity={ENTITIES.offers} />}
        {activeTab === 'appointments' && <Appointments />}
        {activeTab === 'assessments' && <Assessments />}
        {activeTab === 'settings' && <SettingsPanel />}
      </div>
    </div>
  )
}

// ============================================================
//  Not-configured + Login screens
// ============================================================

function NotConfigured() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-700 to-primary-900 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 w-full max-w-lg">
        <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mb-5">
          <AlertTriangle className="text-amber-600" size={28} />
        </div>
        <h1 className="font-display text-2xl font-bold mb-2">CMS not configured yet</h1>
        <p className="text-gray-600 mb-5">
          Connect Supabase to enable the content management system. Add these environment
          variables and redeploy:
        </p>
        <pre className="bg-gray-900 text-green-300 text-sm rounded-xl p-4 overflow-x-auto mb-5">
{`NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key`}
        </pre>
        <p className="text-gray-600 text-sm">
          Full step-by-step instructions are in{' '}
          <code className="bg-gray-100 px-2 py-0.5 rounded">CMS_SETUP.md</code>.
        </p>
        <Link href="/" className="btn-primary mt-6">
          Back to site
        </Link>
      </div>
    </div>
  )
}

function LoginScreen() {
  const supabase = getSupabaseBrowser()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) setError(error.message)
  }

  return (
    <div className="min-h-screen gradient-mesh flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 w-full max-w-md">
        <h1 className="font-display text-3xl font-bold text-center mb-1 text-gradient">
          Dermstrata CMS
        </h1>
        <p className="text-center text-gray-500 mb-8">Admin sign in</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2 text-sm">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-primary-400"
              placeholder="admin@dermstrata.com"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2 text-sm">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-primary-400"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2">{error}</p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 className="animate-spin" size={18} /> : 'Login'}
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6 text-xs">
          Create the admin user in Supabase → Authentication → Users.
        </p>
      </div>
    </div>
  )
}

// ============================================================
//  Overview
// ============================================================

function Overview({ onNavigate }: { onNavigate: (t: string) => void }) {
  const supabase = getSupabaseBrowser()
  const [counts, setCounts] = useState({
    services: 0,
    testimonials: 0,
    blog_posts: 0,
    appointments: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) return
    const load = async () => {
      const tables = ['services', 'testimonials', 'blog_posts', 'appointments'] as const
      const results = await Promise.all(
        tables.map((t) => supabase.from(t).select('*', { count: 'exact', head: true }))
      )
      setCounts({
        services: results[0].count ?? 0,
        testimonials: results[1].count ?? 0,
        blog_posts: results[2].count ?? 0,
        appointments: results[3].count ?? 0,
      })
      setLoading(false)
    }
    load()
  }, [supabase])

  const stats = [
    { label: 'Total Services', value: counts.services },
    { label: 'Testimonials', value: counts.testimonials },
    { label: 'Blog Posts', value: counts.blog_posts },
    { label: 'Appointments', value: counts.appointments },
  ]

  const actions = [
    { label: '+ Add New Service', tab: 'services' },
    { label: '+ Add Blog Post', tab: 'blog' },
    { label: '+ Add Testimonial', tab: 'testimonials' },
    { label: 'View Appointments', tab: 'appointments' },
  ]

  return (
    <div>
      <h2 className="font-display text-3xl font-bold mb-6">Dashboard Overview</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-3xl p-6 shadow-card">
            <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
            <p className="font-display text-4xl font-bold text-gradient mt-2">
              {loading ? '—' : stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-3xl p-6 shadow-card">
        <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {actions.map((a) => (
            <button
              key={a.label}
              onClick={() => onNavigate(a.tab)}
              className="btn-primary justify-start"
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============================================================
//  Generic entity manager (services / testimonials / blog)
// ============================================================

function EntityManager({ entity }: { entity: EntityDef }) {
  const supabase = getSupabaseBrowser()
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<any | null>(null)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    const { data, error } = await supabase
      .from(entity.table)
      .select('*')
      .order(entity.orderBy.column, { ascending: entity.orderBy.ascending })
    if (error) setError(error.message)
    setRows(data ?? [])
    setLoading(false)
  }, [supabase, entity])

  useEffect(() => {
    load()
  }, [load])

  const handleDelete = async (id: string) => {
    if (!supabase) return
    if (!window.confirm('Delete this item? This cannot be undone.')) return
    const { error } = await supabase.from(entity.table).delete().eq('id', id)
    if (error) {
      setError(error.message)
      return
    }
    load()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-3xl font-bold">Manage {entity.label}</h2>
        <div className="flex gap-2">
          <button
            onClick={load}
            className="w-11 h-11 rounded-full bg-white shadow-card flex items-center justify-center text-gray-500 hover:text-primary-700"
            aria-label="Refresh"
          >
            <RefreshCw size={18} />
          </button>
          <button
            onClick={() => setEditing({ ...entity.defaults })}
            className="btn-primary"
          >
            <Plus size={18} />
            Add {entity.singular}
          </button>
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2 mb-4">{error}</p>
      )}

      <div className="bg-white rounded-3xl shadow-card overflow-hidden">
        {loading ? (
          <div className="p-10 flex justify-center">
            <Loader2 className="animate-spin text-primary-600" size={28} />
          </div>
        ) : rows.length === 0 ? (
          <p className="p-10 text-center text-gray-500">
            No {entity.label.toLowerCase()} yet. Click &ldquo;Add {entity.singular}&rdquo; to
            create one.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream-100">
                <tr>
                  {entity.columns.map((c) => (
                    <th key={c.key} className="px-6 py-3 text-left font-semibold text-sm text-gray-600">
                      {c.label}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-right font-semibold text-sm text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-t border-cream-200 hover:bg-cream-50">
                    {entity.columns.map((c) => (
                      <td key={c.key} className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">
                        {c.key === 'rating' ? (
                          <span className="text-accent-500">
                            {'★'.repeat(Number(row[c.key]) || 0)}
                          </span>
                        ) : (
                          String(row[c.key] ?? '')
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditing(row)}
                          className="w-9 h-9 rounded-full bg-primary-50 text-primary-700 flex items-center justify-center hover:bg-primary-100"
                          aria-label="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(row.id)}
                          className="w-9 h-9 rounded-full bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100"
                          aria-label="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {editing && (
        <EntityForm
          entity={entity}
          initial={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            load()
          }}
        />
      )}
    </div>
  )
}

function EntityForm({
  entity,
  initial,
  onClose,
  onSaved,
}: {
  entity: EntityDef
  initial: any
  onClose: () => void
  onSaved: () => void
}) {
  const supabase = getSupabaseBrowser()
  const [form, setForm] = useState<any>(initial)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const setField = (name: string, value: any) =>
    setForm((f: any) => ({ ...f, [name]: value }))

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setSaving(true)
    setError('')

    // Build a clean payload from the configured fields only.
    const payload: Record<string, any> = {}
    for (const field of entity.fields) {
      let value = form[field.name]
      if (field.type === 'list') {
        value = (Array.isArray(value) ? value : String(value ?? '').split('\n'))
          .map((s: string) => s.trim())
          .filter(Boolean)
      } else if (field.type === 'number') {
        value = Number(value) || 0
      } else if (field.type === 'boolean') {
        value = Boolean(value)
      } else if (field.type === 'date') {
        value = value || new Date().toISOString().slice(0, 10)
      }
      payload[field.name] = value
    }

    const isEdit = Boolean(form.id)
    const { error } = isEdit
      ? await supabase.from(entity.table).update(payload).eq('id', form.id)
      : await supabase.from(entity.table).insert(payload)

    setSaving(false)
    if (error) {
      setError(error.message)
      return
    }
    onSaved()
  }

  return (
    <Modal title={`${form.id ? 'Edit' : 'New'} ${entity.singular}`} onClose={onClose}>
      <form onSubmit={handleSave} className="space-y-4">
        {entity.fields.map((field) => (
          <Field key={field.name} field={field} value={form[field.name]} onChange={setField} />
        ))}

        {error && (
          <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2">{error}</p>
        )}

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="btn-primary flex-1">
            {saving ? <Loader2 className="animate-spin" size={18} /> : 'Save'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

function Field({
  field,
  value,
  onChange,
}: {
  field: FieldDef
  value: any
  onChange: (name: string, value: any) => void
}) {
  const base =
    'w-full px-4 py-3 rounded-2xl border border-gray-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-primary-400'

  if (field.type === 'boolean') {
    return (
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(field.name, e.target.checked)}
          className="w-5 h-5 rounded accent-primary-600"
        />
        <span className="text-gray-700 font-medium text-sm">{field.label}</span>
      </label>
    )
  }

  return (
    <div>
      <label className="block text-gray-700 font-medium mb-2 text-sm">{field.label}</label>
      {field.type === 'textarea' ? (
        <textarea
          rows={4}
          value={value ?? ''}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={base}
          placeholder={field.placeholder}
        />
      ) : field.type === 'list' ? (
        <textarea
          rows={5}
          value={Array.isArray(value) ? value.join('\n') : value ?? ''}
          onChange={(e) => onChange(field.name, e.target.value.split('\n'))}
          className={base}
          placeholder="One item per line"
        />
      ) : field.type === 'select' ? (
        <select
          value={value ?? ''}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={base}
        >
          {field.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
          value={value ?? ''}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={base}
          placeholder={field.placeholder}
        />
      )}
    </div>
  )
}

// ============================================================
//  Appointments
// ============================================================

const STATUSES = ['new', 'contacted', 'scheduled', 'done']

function Appointments() {
  const supabase = getSupabaseBrowser()
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    setRows(data ?? [])
    setLoading(false)
  }, [supabase])

  useEffect(() => {
    load()
  }, [load])

  const updateStatus = async (id: string, status: string) => {
    if (!supabase) return
    await supabase.from('appointments').update({ status }).eq('id', id)
    load()
  }

  const remove = async (id: string) => {
    if (!supabase) return
    if (!window.confirm('Delete this appointment request?')) return
    await supabase.from('appointments').delete().eq('id', id)
    load()
  }

  const statusColor: Record<string, string> = {
    new: 'bg-primary-100 text-primary-700',
    contacted: 'bg-amber-100 text-amber-700',
    scheduled: 'bg-blue-100 text-blue-700',
    done: 'bg-gray-200 text-gray-600',
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-3xl font-bold">Appointment Requests</h2>
        <button
          onClick={load}
          className="w-11 h-11 rounded-full bg-white shadow-card flex items-center justify-center text-gray-500 hover:text-primary-700"
          aria-label="Refresh"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2 mb-4">{error}</p>
      )}

      {loading ? (
        <div className="bg-white rounded-3xl shadow-card p-10 flex justify-center">
          <Loader2 className="animate-spin text-primary-600" size={28} />
        </div>
      ) : rows.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-card p-10 text-center text-gray-500">
          No appointment requests yet. Submissions from the contact form will appear here.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {rows.map((a) => (
            <div key={a.id} className="bg-white rounded-3xl shadow-card p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-bold text-gray-900">{a.name}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(a.created_at).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    statusColor[a.status] ?? 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {a.status}
                </span>
              </div>
              <div className="text-sm text-gray-600 space-y-1 mb-4">
                {a.phone && (
                  <p>
                    📞{' '}
                    <a href={`tel:${a.phone}`} className="text-primary-600">
                      {a.phone}
                    </a>
                  </p>
                )}
                {a.email && (
                  <p>
                    ✉️{' '}
                    <a href={`mailto:${a.email}`} className="text-primary-600 break-all">
                      {a.email}
                    </a>
                  </p>
                )}
                {a.subject && <p>📋 {a.subject}</p>}
                {a.message && <p className="text-gray-700 mt-2">{a.message}</p>}
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={a.status}
                  onChange={(e) => updateStatus(a.id, e.target.value)}
                  className="text-sm px-3 py-2 rounded-full border border-gray-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => remove(a.id)}
                  className="w-9 h-9 rounded-full bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100"
                  aria-label="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ============================================================
//  Skin Analyses (assessments)
// ============================================================

const TREATMENTS = [
  'HydraFacial',
  'OxyGeneo',
  'Laser',
  'Chemical Peel',
  'PRP',
  'Microneedling',
  'Consultation',
]

const SEVERITIES = ['Mild', 'Moderate', 'Severe', 'Critical']
const ASSESSMENT_STATUSES = ['new', 'reviewed', 'contacted', 'scheduled']

const ASSESSMENT_LABELS: Record<string, string> = {
  gender: 'Gender',
  age: 'Age',
  concern: 'Concerns',
  skin_type: 'Skin type',
  duration: 'Duration',
  severity_self: 'Severity (self)',
  occasion: 'Occasion',
  current_care: 'Current care',
  sun_exposure: 'Sun exposure',
  sunscreen: 'Sunscreen use',
  water_intake: 'Water intake',
  sleep: 'Sleep',
  diet: 'Diet',
  lifestyle: 'Lifestyle',
  allergies: 'Sensitive/allergic',
  previous_treatments: 'Tried before',
}

function prettyKey(k: string): string {
  return k.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function Assessments() {
  const supabase = getSupabaseBrowser()
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    const { data, error } = await supabase
      .from('skin_assessments')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    setRows(data ?? [])
    setLoading(false)
  }, [supabase])

  useEffect(() => {
    load()
  }, [load])

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-3xl font-bold">Skin Analyses</h2>
        <button
          onClick={load}
          className="w-11 h-11 rounded-full bg-white shadow-card flex items-center justify-center text-gray-500 hover:text-primary-700"
          aria-label="Refresh"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2 mb-4">{error}</p>
      )}

      {loading ? (
        <div className="bg-white rounded-3xl shadow-card p-10 flex justify-center">
          <Loader2 className="animate-spin text-primary-600" size={28} />
        </div>
      ) : rows.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-card p-10 text-center text-gray-500">
          No skin analyses yet. Submissions from the app appear here.
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-5">
          {rows.map((a) => (
            <AssessmentCard key={a.id} assessment={a} onChanged={load} />
          ))}
        </div>
      )}
    </div>
  )
}

function AssessmentCard({ assessment, onChanged }: { assessment: any; onChanged: () => void }) {
  const supabase = getSupabaseBrowser()
  const [severity, setSeverity] = useState<string>(assessment.severity ?? '')
  const [recommendation, setRecommendation] = useState<string>(assessment.recommendation ?? '')
  const [status, setStatus] = useState<string>(assessment.status ?? 'new')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const addTreatment = (t: string) => {
    setRecommendation((prev) => (prev ? `${prev}, ${t}` : t))
  }

  const save = async () => {
    if (!supabase) return
    setSaving(true)
    setSaved(false)
    const { error } = await supabase
      .from('skin_assessments')
      .update({ severity, recommendation, status })
      .eq('id', assessment.id)
    setSaving(false)
    if (!error) {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  const remove = async () => {
    if (!supabase) return
    if (!window.confirm('Delete this analysis?')) return
    await supabase.from('skin_assessments').delete().eq('id', assessment.id)
    onChanged()
  }

  // Prefer the full answers JSON (covers all questions); fall back to columns.
  const answersObj: Record<string, any> =
    assessment.answers && typeof assessment.answers === 'object' ? assessment.answers : {}
  const facts: { label: string; value: string | null }[] =
    Object.keys(answersObj).length > 0
      ? Object.entries(answersObj)
          .filter(([, v]) => v != null && String(v).trim() !== '')
          .map(([k, v]) => ({ label: ASSESSMENT_LABELS[k] ?? prettyKey(k), value: String(v) }))
      : [
          { label: 'Gender', value: assessment.gender },
          { label: 'Age', value: assessment.age },
          { label: 'Concern', value: assessment.primary_concern },
          { label: 'Skin type', value: assessment.skin_type },
          { label: 'Duration', value: assessment.duration },
          { label: 'Severity (self)', value: assessment.severity_self },
          { label: 'Occasion', value: assessment.occasion },
          { label: 'Current care', value: assessment.current_care },
        ]

  const waHref = `https://wa.me/${(assessment.phone ?? '').replace(/\D/g, '')}`

  return (
    <div className="bg-white rounded-3xl shadow-card p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="font-bold text-gray-900">{assessment.name}</p>
          <p className="text-sm text-gray-500">{new Date(assessment.created_at).toLocaleString()}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-primary-700 mt-1">
            {assessment.phone && (
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="hover:underline">
                📱 {assessment.phone}
              </a>
            )}
            {assessment.email && <span className="text-gray-500">{assessment.email}</span>}
          </div>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary-50 text-primary-700">
          {status}
        </span>
      </div>

      {/* Answers */}
      <div className="grid grid-cols-2 gap-2 mb-5">
        {facts
          .filter((f) => f.value)
          .map((f) => (
            <div key={f.label} className="rounded-xl bg-cream-100 px-3 py-2">
              <p className="text-[11px] uppercase tracking-wide text-gray-400">{f.label}</p>
              <p className="text-sm text-gray-800 font-medium">{f.value}</p>
            </div>
          ))}
      </div>

      {/* Grading */}
      <div className="space-y-4 border-t border-cream-200 pt-4">
        <div>
          <label className="block text-gray-700 font-medium mb-2 text-sm">Severity grade</label>
          <div className="flex flex-wrap gap-2">
            {SEVERITIES.map((s) => (
              <button
                key={s}
                onClick={() => setSeverity(s)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                  severity === s
                    ? 'gradient-primary text-white'
                    : 'bg-cream-100 text-gray-600 hover:bg-primary-50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2 text-sm">
            Course of action
          </label>
          <div className="flex flex-wrap gap-2 mb-2">
            {TREATMENTS.map((t) => (
              <button
                key={t}
                onClick={() => addTreatment(t)}
                className="px-3 py-1 rounded-full text-xs font-medium bg-accent-50 text-accent-700 hover:bg-accent-100"
              >
                + {t}
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            value={recommendation}
            onChange={(e) => setRecommendation(e.target.value)}
            placeholder="e.g. Moderate acne — 3 sessions HydraFacial, then review. Fast-track before wedding."
            className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="text-sm px-3 py-2 rounded-full border border-gray-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-primary-400"
          >
            {ASSESSMENT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button onClick={save} disabled={saving} className="btn-primary text-sm">
            {saving ? <Loader2 className="animate-spin" size={16} /> : 'Save'}
          </button>

          {saved && <span className="text-primary-600 text-sm font-medium">✓ Saved</span>}

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-sm ml-auto"
          >
            Message patient
          </a>

          <button
            onClick={remove}
            className="w-9 h-9 rounded-full bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100"
            aria-label="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ============================================================
//  Settings
// ============================================================

function SettingsPanel() {
  const supabase = getSupabaseBrowser()
  const [form, setForm] = useState<any>({
    id: 1,
    clinic_name: '',
    phone: '',
    email: '',
    address: '',
    hours: '',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) return
    supabase
      .from('settings')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (data) setForm(data)
        setLoading(false)
      })
  }, [supabase])

  const setField = (name: string, value: string) =>
    setForm((f: any) => ({ ...f, [name]: value }))

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setSaving(true)
    setError('')
    setSaved(false)
    const { error } = await supabase.from('settings').upsert({ ...form, id: 1 })
    setSaving(false)
    if (error) {
      setError(error.message)
      return
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const fields = [
    { name: 'clinic_name', label: 'Clinic Name' },
    { name: 'phone', label: 'Phone' },
    { name: 'email', label: 'Email' },
    { name: 'address', label: 'Address' },
    { name: 'hours', label: 'Hours' },
  ]

  if (loading) {
    return (
      <div className="bg-white rounded-3xl shadow-card p-10 flex justify-center">
        <Loader2 className="animate-spin text-primary-600" size={28} />
      </div>
    )
  }

  return (
    <div>
      <h2 className="font-display text-3xl font-bold mb-6">Settings</h2>
      <form onSubmit={handleSave} className="bg-white rounded-3xl shadow-card p-6 md:p-8 space-y-5 max-w-2xl">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="block text-gray-700 font-medium mb-2 text-sm">{f.label}</label>
            <input
              type="text"
              value={form[f.name] ?? ''}
              onChange={(e) => setField(f.name, e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
          </div>
        ))}

        {error && (
          <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2">{error}</p>
        )}

        <div className="flex items-center gap-4">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? <Loader2 className="animate-spin" size={18} /> : 'Save Changes'}
          </button>
          {saved && <span className="text-primary-600 font-medium text-sm">✓ Saved</span>}
        </div>
      </form>
    </div>
  )
}

// ============================================================
//  Modal
// ============================================================

function Modal({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: React.ReactNode
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary-950/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-white flex items-center justify-between px-6 py-4 border-b border-cream-200">
          <h3 className="font-display text-xl font-bold">{title}</h3>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-cream-100 flex items-center justify-center text-gray-500"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}
