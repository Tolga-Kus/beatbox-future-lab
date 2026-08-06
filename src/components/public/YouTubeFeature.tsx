import { motion } from 'framer-motion'
import { Mic2, Waves } from 'lucide-react'

export function YouTubeFeature() {
  return (
    <section className="relative overflow-hidden bg-bfl-ink py-20 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,69,32,0.16),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(23,145,156,0.16),transparent_42%)]" />

      <div className="relative mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center mb-10"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-bfl-orange/30 bg-bfl-orange/10 px-4 py-2 text-sm text-bfl-orange">
            <Mic2 className="h-4 w-4" />
            Live am Mikrofon
          </div>

          <h2 className="font-poster text-3xl uppercase text-bfl-cream sm:text-5xl">
            I Don&apos;t Wanna Know – Beatbox am Mikrofon
          </h2>

          <p className="mt-4 text-sm leading-7 text-bfl-muted sm:text-base">
            Ein starkes Beispiel dafür, wie Stimme, Timing, Bass und Gefühl direkt am Mikrofon
            zu einer echten Performance werden.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mx-auto max-w-4xl overflow-hidden rounded-lg border border-white/10 bg-bfl-ink-2 shadow-2xl"
        >
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/P3r7RRJszC0"
              title="Beatbox am Mikrofon – I Don't Wanna Know"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </motion.div>

        <div className="mx-auto mt-6 max-w-4xl rounded-lg border border-bfl-orange/15 bg-bfl-ink-2/70 p-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-md bg-bfl-orange/10 p-2 text-bfl-orange">
              <Waves className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-bfl-cream">
                Vom Mikrofon-Video zum Jugendzentrum-Workshop
              </p>
              <p className="mt-1 text-sm leading-6 text-bfl-muted">
                Jugendliche sehen zuerst, was nur mit Stimme möglich ist. Danach lernen sie Bass,
                Hi-Hat, Snare, Atemkontrolle, Timing und eigene Patterns.
              </p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mx-auto mt-16 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-bfl-teal/30 bg-bfl-teal/10 px-4 py-2 text-sm text-bfl-teal">
            <Waves className="h-4 w-4" />
            Weltklasse-Niveau
          </div>

          <h2 className="font-poster text-3xl uppercase text-bfl-cream sm:text-5xl">
            Loopstation Battle — die besten Beatboxer der Welt
          </h2>

          <p className="mt-4 text-sm leading-7 text-bfl-muted sm:text-base">
            DICE vs. Martin Benati, Grand Final der Grand Beatbox Battle (Boss Loopstation
            Weltmeisterschaft): mehrere Stimmen, Loops und Beats live übereinandergelegt zu
            einem kompletten Track. Genau diese Technik lernen die Jugendlichen im Future
            Media Lab kennen.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-lg border border-white/10 bg-bfl-ink-2 shadow-2xl"
        >
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/xQAxSPncF9k"
              title="DICE vs Martin Benati – GBB25 BOSS Loopstation Grand Final"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
