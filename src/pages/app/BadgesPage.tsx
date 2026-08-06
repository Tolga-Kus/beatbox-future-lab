import { Award, Star, Lock } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { Card } from '@/components/ui/Card'

// Badge-System für Beatbox Future Lab
// Badges werden durch Punkte und Modul-Abschlüsse freigeschaltet
const BADGE_CATALOG = [
  { id: 'first-beat', icon: '🥁', title: 'Erster Beat', description: 'Schließe dein erstes Modul ab', pointsRequired: 0, color: 'bfl-cyan' },
  { id: 'bass-master', icon: '💥', title: 'Bass Master', description: 'Lerne alle Grundsounds', pointsRequired: 50, color: 'bfl-violet-2' },
  { id: 'rhythm-king', icon: '🎵', title: 'Rhythm King', description: 'Halte einen Beat für 30 Sekunden', pointsRequired: 100, color: 'bfl-magenta' },
  { id: 'freestyle', icon: '🎤', title: 'Freestyle Artist', description: 'Beatboxe 30 Sekunden frei', pointsRequired: 200, color: 'bfl-green' },
  { id: 'uploader', icon: '📤', title: 'Uploader', description: 'Lade dein erstes Projekt hoch', pointsRequired: 150, color: 'bfl-cyan' },
  { id: 'performer', icon: '🎭', title: 'Performer', description: 'Tritt vor der Gruppe auf', pointsRequired: 300, color: 'bfl-orange' },
  { id: 'mic-technique', icon: '🎙️', title: 'Mic Technique', description: 'Schließe das Mikrofon-Modul ab', pointsRequired: 250, color: 'bfl-violet-2' },
  { id: 'finisher', icon: '🏆', title: 'Future Lab Finisher', description: 'Alle 10 Module abgeschlossen', pointsRequired: 500, color: 'bfl-cyan' },
]

export function BadgesPage() {
  const { profile } = useAuth()
  const points = profile?.points ?? 0
  const earned = BADGE_CATALOG.filter(b => points >= b.pointsRequired)

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-bfl-white flex items-center gap-2">
          <Award className="w-6 h-6 text-bfl-violet-2" /> Badges
        </h1>
        <p className="text-bfl-gray-1 text-sm mt-1">
          Schalte Badges frei, indem du Module abschließt und Punkte sammelst.
        </p>
      </div>

      {/* Points display */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-bfl-cyan/10 border border-bfl-cyan/20">
        <Star className="w-5 h-5 text-bfl-cyan" />
        <div>
          <p className="text-sm font-bold text-bfl-white">{points} Punkte gesammelt</p>
          <p className="text-xs text-bfl-gray-2">{earned.length} von {BADGE_CATALOG.length} Badges freigeschaltet</p>
        </div>
      </div>

      {/* Earned badges */}
      {earned.length > 0 && (
        <div>
          <h2 className="font-semibold text-bfl-white text-sm mb-3">
            Deine Badges ({earned.length})
          </h2>
          <div className="flex flex-wrap gap-3">
            {earned.map((b) => (
              <div
                key={b.id}
                className="flex flex-col items-center gap-1.5 p-4 rounded-xl bg-gradient-to-br from-bfl-violet/20 to-bfl-cyan/10 border border-bfl-violet/30 min-w-[90px]"
              >
                <span className="text-2xl">{b.icon}</span>
                <span className="text-xs font-medium text-bfl-white text-center leading-tight">{b.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All badges */}
      <div>
        <h2 className="font-semibold text-bfl-white text-sm mb-3">Alle Badges</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {BADGE_CATALOG.map((badge) => {
            const isEarned = points >= badge.pointsRequired
            return (
              <Card key={badge.id} className={`p-4 flex items-center gap-3 transition-opacity ${!isEarned ? 'opacity-40' : ''}`}>
                <span className="text-2xl w-10 text-center">{isEarned ? badge.icon : <Lock className="w-5 h-5 text-bfl-gray-3 mx-auto" />}</span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold ${isEarned ? 'text-bfl-white' : 'text-bfl-gray-2'}`}>
                    {badge.title}
                  </p>
                  <p className="text-xs text-bfl-gray-2 truncate">{badge.description}</p>
                  {!isEarned && (
                    <p className="text-xs text-bfl-gray-3 mt-0.5">
                      Ab {badge.pointsRequired} Punkten
                    </p>
                  )}
                </div>
                {isEarned && (
                  <span className="text-xs text-bfl-green font-medium flex-shrink-0">Erhalten</span>
                )}
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
