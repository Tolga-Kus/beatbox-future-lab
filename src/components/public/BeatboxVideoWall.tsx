import { motion } from "framer-motion";

const videos = [
  {
    artist: "Jollux vs Storm",
    title: "Junior-Weltmeisterschaft — Finale (U18)",
    videoId: "RKYkwUNXmGM",
    note: "Zwei Jugendliche unter 18 im WM-Finale. Genau das zeigt: Das Niveau ist erreichbar — auch für Teilnehmer, die gerade erst anfangen.",
  },
  {
    artist: "Rythmind",
    title: "Loopstation-Weltmeister 2019 — Compilation",
    videoId: "IX8p4GAfUoU",
    note: "Mehrere Stimmen live übereinandergelegt zu einem kompletten Track. Genau diese Loopstation-Technik lernen Jugendliche im Future Media Lab kennen.",
  },
  {
    artist: "NaPoM vs Alexinho",
    title: "Viertelfinale — Beatbox Weltmeisterschaft",
    videoId: "JUkEzCGtmZk",
    note: "Zwei internationale Top-Beatboxer im direkten Duell — Timing, Style und Bühnenpräsenz auf höchstem Niveau.",
  },
  {
    artist: "Improver",
    title: "I Don't Wanna Know #beatbox",
    videoId: "nonsdlm7xG4",
    note: "Melodischer Beatbox-Ansatz, starker Wiedererkennungswert, gut als Inspiration für Jugendliche.",
  },
  {
    artist: "MR. KUALA",
    title: "I Don't Wanna Know #beatbox",
    videoId: "RpHga8CYDBg",
    note: "Alternative Version desselben Songs als Vergleich: Wie unterschiedlich Beatbox-Interpretationen wirken können.",
  },
];

const creators = [
  "Rythmind",
  "Alexinho",
  "DICE",
  "Martin Benati",
  "Improver",
  "D-low",
  "Codfish",
  "Show-Go",
  "Alem",
  "NaPoM",
  "Berywam",
  "Gene Shinozaki",
];

export function BeatboxVideoWall() {
  return (
    <section className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-12 max-w-4xl"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-bfl-orange">
            Inspiration
          </p>
          <h2 className="font-poster text-4xl uppercase sm:text-6xl">
            Beatbox-Videos, die Jugendliche wirklich packen.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-bfl-muted">
            Von der Junior-Weltmeisterschaft bis zur Loopstation-Elite: Diese externen
            YouTube-Videos zeigen, welches Niveau mit Stimme, Rhythmus und Technik
            möglich ist — und wie schnell auch Jugendliche dahin kommen können.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {videos.map((video, index) => (
            <motion.article
              key={video.videoId}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="group overflow-hidden rounded-lg border border-white/10 bg-bfl-ink-2 shadow-2xl"
            >
              <div className="aspect-video w-full overflow-hidden bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0`}
                  title={`${video.artist} - ${video.title}`}
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="p-6">
                <div className="mb-4 inline-flex rounded-full border border-bfl-orange/25 bg-bfl-orange/10 px-3 py-1 text-xs font-bold text-bfl-orange">
                  {video.artist}
                </div>

                <h3 className="font-poster text-2xl uppercase">{video.title}</h3>
                <p className="mt-3 leading-7 text-bfl-muted">{video.note}</p>

                <a
                  href={`https://www.youtube.com/watch?v=${video.videoId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:border-bfl-orange/50 hover:bg-white/10"
                >
                  Auf YouTube öffnen →
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mt-8 rounded-lg border border-white/10 bg-black/25 p-6 backdrop-blur"
        >
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-bfl-teal">
                Creator Map
              </p>
              <h3 className="font-poster mt-2 text-2xl uppercase">
                Weitere Beatboxer als Inspirationsliste
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-bfl-muted">
              Diese ausgewählten Performer öffnen den Blick dafür, was mit Stimme,
              Rhythmus und Kreativität möglich ist — und machen sofort spürbar,
              warum Beatbox Jugendliche so schnell begeistert.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {creators.map((creator) => (
              <a
                key={creator}
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  creator + " beatbox"
                )}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-sm font-bold text-bfl-cream transition hover:border-bfl-teal/50 hover:bg-white/10"
              >
                {creator}
              </a>
            ))}
          </div>

          <p className="mt-5 text-xs leading-6 text-bfl-muted/70">
            Hinweis: Die eingebetteten Videos bleiben Inhalte der jeweiligen
            Rechteinhaber. Für Werbung, Trailer oder Social Ads solltest du
            eigene Clips oder lizenzierte Inhalte verwenden.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
