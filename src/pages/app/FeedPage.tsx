import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, Heart, Share2, Play, Clock } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { LoadingState } from '@/components/ui/LoadingState'
import { formatDistanceToNow } from 'date-fns'
import { de } from 'date-fns/locale'

interface FeedItem {
  id: string
  media_url: string
  caption: string | null
  created_at: string
  challenge_title: string | null
  display_name: string
  avatar_url: string | null
}

function Avatar({ name, url }: { name: string; url: string | null }) {
  if (url) {
    return <img src={url} alt={name} className="w-10 h-10 rounded-full object-cover" />
  }
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bfl-violet to-bfl-cyan flex items-center justify-center text-bfl-white font-display font-bold text-sm flex-shrink-0">
      {initials}
    </div>
  )
}

function LikeButton() {
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(Math.floor(Math.random() * 20))
  return (
    <button
      onClick={() => {
        setLiked((prev) => !prev)
        setCount((prev) => (liked ? prev - 1 : prev + 1))
      }}
      className={`flex items-center gap-1.5 text-sm transition-colors ${liked ? 'text-bfl-magenta' : 'text-bfl-gray-2 hover:text-bfl-magenta'}`}
    >
      <Heart className={`w-4 h-4 transition-all ${liked ? 'fill-bfl-magenta scale-110' : ''}`} />
      <span>{count}</span>
    </button>
  )
}

function FeedCard({ item, index }: { item: FeedItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <div className="bg-bfl-navy-2/80 border border-bfl-gray-3 backdrop-blur rounded-2xl overflow-hidden">
        {/* Media area */}
        <a
          href={item.media_url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block h-52 sm:h-64 bg-bfl-black group"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-bfl-black/70 via-transparent to-transparent z-10" />
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="w-14 h-14 rounded-full bg-bfl-cyan/20 border border-bfl-cyan/40 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-200">
              <Play className="w-6 h-6 text-bfl-cyan fill-bfl-cyan ml-0.5" />
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-bfl-violet/10 to-bfl-cyan/5" />
          {item.challenge_title && (
            <div className="absolute top-3 left-3 z-20">
              <span className="text-xs px-2.5 py-1 rounded-full bg-bfl-violet/70 border border-bfl-violet/40 text-bfl-white backdrop-blur-sm font-medium">
                {item.challenge_title}
              </span>
            </div>
          )}
        </a>

        {/* Card body */}
        <div className="p-4 space-y-3">
          {/* Author row */}
          <div className="flex items-center gap-3">
            <Avatar name={item.display_name} url={item.avatar_url} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-bfl-white truncate">{item.display_name}</p>
              <div className="flex items-center gap-1 text-xs text-bfl-gray-2">
                <Clock className="w-3 h-3" />
                <span>
                  {formatDistanceToNow(new Date(item.created_at), { addSuffix: true, locale: de })}
                </span>
              </div>
            </div>
          </div>

          {/* Caption */}
          {item.caption && (
            <p className="text-sm text-bfl-gray-1 leading-relaxed line-clamp-2">{item.caption}</p>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-1 border-t border-bfl-gray-3">
            <LikeButton />
            <button className="flex items-center gap-1.5 text-sm text-bfl-gray-2 hover:text-bfl-cyan transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Teilen</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function FeedPage() {
  const [items, setItems] = useState<FeedItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('bfl_challenge_submissions')
        .select(`
          id,
          media_url,
          caption,
          created_at,
          challenge_id,
          user_id
        `)
        .eq('status', 'approved')
        .order('created_at', { ascending: false })
        .limit(50)

      if (!data) {
        setLoading(false)
        return
      }

      const userIds = [...new Set(data.map((s) => s.user_id))]
      const challengeIds = [...new Set(data.map((s) => s.challenge_id).filter(Boolean))]

      const [membersRes, challengesRes] = await Promise.all([
        userIds.length > 0
          ? supabase
              .from('bfl_members')
              .select('user_id, display_name, avatar_url')
              .in('user_id', userIds)
          : Promise.resolve({ data: [] }),
        challengeIds.length > 0
          ? supabase
              .from('bfl_challenges')
              .select('id, title')
              .in('id', challengeIds)
          : Promise.resolve({ data: [] }),
      ])

      const membersMap = new Map(
        (membersRes.data ?? []).map((m) => [m.user_id, m])
      )
      const challengesMap = new Map(
        (challengesRes.data ?? []).map((c) => [c.id, c])
      )

      const feed: FeedItem[] = data.map((sub) => ({
        id: sub.id,
        media_url: sub.media_url,
        caption: sub.caption,
        created_at: sub.created_at,
        challenge_title: sub.challenge_id ? (challengesMap.get(sub.challenge_id)?.title ?? null) : null,
        display_name: membersMap.get(sub.user_id)?.display_name ?? 'Unbekannt',
        avatar_url: membersMap.get(sub.user_id)?.avatar_url ?? null,
      }))

      setItems(feed)
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-bfl-cyan/10 flex items-center justify-center text-bfl-cyan">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-bfl-white">Feed</h1>
            <p className="text-bfl-gray-2 text-sm">Entdecke Beatbox-Projekte</p>
          </div>
        </div>
      </motion.div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-bfl-navy-3 flex items-center justify-center mb-4">
            <Activity className="w-8 h-8 text-bfl-gray-3" />
          </div>
          <p className="font-display font-semibold text-bfl-white text-lg mb-2">Noch nichts im Feed</p>
          <p className="text-bfl-gray-2 text-sm max-w-xs">
            Sobald Projekte freigegeben werden, erscheinen sie hier. Lade deinen ersten Beat hoch!
          </p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {items.map((item, i) => (
            <FeedCard key={item.id} item={item} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
