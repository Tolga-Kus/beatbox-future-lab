import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingState } from '@/components/ui/LoadingState'
import { Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import type { BflCourse } from '@/types/database'

function difficultyColor(d: string | null | undefined): 'green' | 'cyan' | 'orange' {
  if (d === 'intermediate') return 'cyan'
  if (d === 'advanced') return 'orange'
  return 'green'
}

function difficultyLabel(d: string | null | undefined) {
  if (d === 'intermediate') return 'Mittel'
  if (d === 'advanced') return 'Fortgeschritten'
  return 'Einsteiger'
}

export function AdminModulesPage() {
  const [courses, setCourses] = useState<BflCourse[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('bfl_courses').select('*').order('sort_order')
      .then(({ data }) => { setCourses(data ?? []); setLoading(false) })
  }, [])

  async function togglePublish(course: BflCourse) {
    const { error } = await supabase
      .from('bfl_courses')
      .update({ is_published: !course.is_published })
      .eq('id', course.id)
    if (error) { toast.error('Fehler'); return }
    setCourses(prev => prev.map(c => c.id === course.id ? { ...c, is_published: !c.is_published } : c))
    toast.success(course.is_published ? 'Modul deaktiviert' : 'Modul veröffentlicht')
  }

  if (loading) return <LoadingState />

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="font-display font-bold text-2xl text-bfl-white">Module</h1>
      <Card>
        <div className="divide-y divide-bfl-gray-3">
          {courses.map(course => (
            <div key={course.id} className="flex items-center gap-4 px-5 py-4">
              <div className="w-10 h-10 rounded-lg bg-bfl-violet/10 flex items-center justify-center text-xs font-mono font-bold text-bfl-violet-2 flex-shrink-0">
                {course.module_number ? `M${course.module_number}` : '–'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-bfl-white text-sm truncate">{course.title}</p>
                <p className="text-xs text-bfl-gray-2">
                  {course.duration_minutes ?? '–'} Min. · {difficultyLabel(course.difficulty ?? course.level)}
                </p>
              </div>
              <Badge color={difficultyColor(course.difficulty ?? course.level)} size="sm">
                {difficultyLabel(course.difficulty ?? course.level)}
              </Badge>
              <Button
                size="sm"
                variant={course.is_published ? 'ghost' : 'outline'}
                leftIcon={course.is_published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                onClick={() => togglePublish(course)}
              >
                {course.is_published ? 'Aktiv' : 'Inaktiv'}
              </Button>
            </div>
          ))}
          {courses.length === 0 && <p className="px-5 py-8 text-sm text-bfl-gray-2 text-center">Keine Module.</p>}
        </div>
      </Card>
    </div>
  )
}
