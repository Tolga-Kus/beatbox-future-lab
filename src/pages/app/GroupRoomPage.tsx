import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Send, MessageSquare } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase/client'
import { SafetyNotice } from '@/components/ui/SafetyNotice'
import { LoadingState, EmptyState } from '@/components/ui/LoadingState'
import { timeAgo } from '@/lib/utils'
import toast from 'react-hot-toast'
import type { DbGroupRoom, DbGroupMessage } from '@/types/database'

type MessageWithProfile = DbGroupMessage & { profile: { display_name: string } }

export function GroupRoomPage() {
  const { profile, organization } = useAuth()
  const [room, setRoom] = useState<DbGroupRoom | null>(null)
  const [messages, setMessages] = useState<MessageWithProfile[]>([])
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [loading, setLoading] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!organization) return
    async function load() {
      const { data: roomData } = await supabase
        .from('group_rooms').select('*').eq('organization_id', organization!.id).eq('is_active', true).limit(1).single()
      if (!roomData) { setLoading(false); return }
      setRoom(roomData)
      const { data: msgs } = await supabase
        .from('group_messages')
        .select('*, profile:profiles(display_name)')
        .eq('room_id', roomData.id).eq('status', 'visible')
        .order('created_at').limit(50)
      setMessages((msgs as MessageWithProfile[]) ?? [])
      setLoading(false)

      // Real-time subscription
      const channel = supabase.channel(`room:${roomData.id}`)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'group_messages', filter: `room_id=eq.${roomData.id}` },
          async (payload) => {
            const { data: newMsg } = await supabase
              .from('group_messages').select('*, profile:profiles(display_name)').eq('id', payload.new.id).single()
            if (newMsg) setMessages(prev => [...prev, newMsg as MessageWithProfile])
          }
        ).subscribe()
      return () => { supabase.removeChannel(channel) }
    }
    load()
  }, [organization])

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  async function send() {
    if (!text.trim() || !room || !profile || sending) return
    setSending(true)
    const body = text.trim()
    setText('')
    const { error } = await supabase.from('group_messages').insert({
      room_id: room.id, profile_id: profile.id, body,
    })
    if (error) { toast.error('Nachricht konnte nicht gesendet werden.'); setText(body) }
    setSending(false)
  }

  if (loading) return <LoadingState />
  if (!room) return <EmptyState icon={<MessageSquare className="w-6 h-6" />} title="Kein Gruppenraum" description="Dein Betreuer hat noch keinen Gruppenraum eingerichtet." />

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 flex-shrink-0">
        <div className="w-10 h-10 rounded-xl bg-bfl-cyan/10 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-bfl-cyan" />
        </div>
        <div>
          <h1 className="font-display font-bold text-bfl-white text-lg">{room.title}</h1>
          {room.description && <p className="text-xs text-bfl-gray-2">{room.description}</p>}
        </div>
      </div>

      <SafetyNotice className="flex-shrink-0 mb-4">
        Dieser Gruppenraum wird von deinem Betreuer moderiert. Keine persönlichen Daten, keine Beleidigungen.
        Unangemessene Nachrichten werden entfernt.
      </SafetyNotice>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-1">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <MessageSquare className="w-8 h-8 text-bfl-gray-3 mb-3" />
            <p className="text-sm text-bfl-gray-2">Noch keine Nachrichten. Starte das Gespräch!</p>
          </div>
        ) : (
          messages.map((msg, i) => {
            const isOwn = msg.profile_id === profile?.id
            return (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.02, 0.3) }}
                className={`flex gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-bfl-violet to-bfl-magenta flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-1">
                  {msg.profile?.display_name?.charAt(0).toUpperCase() ?? '?'}
                </div>
                <div className={`max-w-[75%] ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
                  {!isOwn && <span className="text-xs text-bfl-gray-2 mb-1">{msg.profile?.display_name}</span>}
                  <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${isOwn ? 'bg-bfl-cyan/20 border border-bfl-cyan/20 text-bfl-white rounded-tr-sm' : 'bg-bfl-navy-2 border border-bfl-gray-3 text-bfl-white rounded-tl-sm'}`}>
                    {msg.body}
                  </div>
                  <span className="text-xs text-bfl-gray-3 mt-1">{timeAgo(msg.created_at)}</span>
                </div>
              </motion.div>
            )
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2 flex-shrink-0">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
          placeholder="Nachricht schreiben…"
          maxLength={500}
          className="flex-1 px-4 py-2.5 rounded-xl bg-bfl-navy-2 border border-bfl-gray-3 text-bfl-white text-sm placeholder:text-bfl-gray-2 focus:outline-none focus:border-bfl-cyan/40 transition-all"
        />
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={send}
          disabled={!text.trim() || sending}
          className="w-11 h-11 rounded-xl bg-bfl-cyan/20 border border-bfl-cyan/30 flex items-center justify-center text-bfl-cyan hover:bg-bfl-cyan/30 transition-all disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  )
}
