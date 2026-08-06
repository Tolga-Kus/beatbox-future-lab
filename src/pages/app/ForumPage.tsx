// src/pages/app/ForumPage.tsx
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { LoadingState } from '@/components/ui/LoadingState'
import { timeAgo } from '@/lib/utils'
import { MessageSquare } from 'lucide-react'
import type { DbForumCategory, DbForumThread } from '@/types/database'

export function ForumPage() {
  const [categories, setCategories] = useState<DbForumCategory[]>([])
  const [threads, setThreads] = useState<DbForumThread[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      supabase.from('forum_categories').select('*').eq('is_active', true).order('order_index'),
      supabase.from('forum_threads').select('*').in('status', ['open', 'pinned']).order('created_at', { ascending: false }).limit(30),
    ]).then(([{ data: cats }, { data: t }]) => {
      setCategories(cats ?? [])
      setThreads(t ?? [])
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="font-display font-bold text-2xl text-bfl-white flex items-center gap-2">
        <MessageSquare className="w-6 h-6 text-bfl-cyan" /> Forum
      </h1>
      {categories.map(cat => {
        const catThreads = threads.filter(t => t.category_id === cat.id)
        return (
          <div key={cat.id}>
            <h2 className="font-display font-semibold text-bfl-white text-sm mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-bfl-cyan" />{cat.title}
            </h2>
            {cat.description && <p className="text-xs text-bfl-gray-2 mb-3">{cat.description}</p>}
            {catThreads.length === 0 ? (
              <p className="text-xs text-bfl-gray-3 px-4 py-3 rounded-xl bg-bfl-navy border border-bfl-gray-3">Noch keine Beiträge in dieser Kategorie.</p>
            ) : (
              <div className="space-y-2">
                {catThreads.map(thread => (
                  <Card key={thread.id} className="p-4">
                    <p className="font-medium text-bfl-white text-sm mb-1">{thread.title}</p>
                    {thread.body && <p className="text-xs text-bfl-gray-2 line-clamp-2">{thread.body}</p>}
                    <p className="text-xs text-bfl-gray-3 mt-2">{timeAgo(thread.created_at)}</p>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
