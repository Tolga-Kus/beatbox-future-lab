import { motion } from "framer-motion";

const learningFeatures = [
  {
    title: "Video-Tutorials",
    text: "Eigene Lernvideos für Beatbox-Grundlagen, Rhythmus, Stimme, Performance und kreative Übungen.",
    badge: "Learn",
  },
  {
    title: "Online-Challenges",
    text: "Jugendliche bekommen Aufgaben, können üben, Ergebnisse hochladen und Fortschritt sichtbar machen.",
    badge: "Practice",
  },
  {
    title: "Live Lab Sessions",
    text: "Zusätzliche digitale Sessions für Gruppen, Jugendzentren oder Ferienprogramme — remote steuerbar.",
    badge: "Live",
  },
  {
    title: "Badges & Fortschritt",
    text: "Motivation durch Level, Abzeichen, abgeschlossene Module und sichtbare Entwicklung.",
    badge: "Progress",
  },
];

const coursePath = [
  "Beatbox Basics",
  "Rhythmus & Timing",
  "Voice Control",
  "Performance Training",
  "Content & KI Lab",
  "Upload Challenge",
];

export function OnlineLearningSection() {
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
          <p className="mb-3 text-sm font-black uppercase tracking-[0.3em] text-bfl-orange">
            Online Academy
          </p>
          <h2 className="font-poster text-4xl uppercase sm:text-6xl">
            Das Future Lab läuft nicht nur vor Ort — es kann online weiterleben.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Jugendzentren erhalten nicht nur einen Workshop, sondern einen
            digitalen Lernbereich: Videos, Tutorials, Übungen, Challenges und
            kreative Aufgaben, die Jugendliche auch nach dem Termin weiterführen
            können.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] p-7 shadow-2xl backdrop-blur"
          >
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">Digitaler Lernpfad</p>
                <h3 className="font-poster mt-1 text-3xl uppercase">Beatbox Future Path</h3>
              </div>
              <div className="rounded-full border border-bfl-orange/25 bg-bfl-orange/10 px-4 py-2 text-xs font-black text-bfl-orange">
                ONLINE
              </div>
            </div>

            <div className="space-y-4">
              {coursePath.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="flex items-center gap-4 rounded-lg border border-white/10 bg-black/25 p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-black text-slate-950">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-black">{item}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      Tutorial, Übung und Aufgabe
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/app/weekly-modules"
                className="rounded-full bg-white px-6 py-3 text-center text-sm font-black text-slate-950 transition hover:bg-bfl-orange/10"
              >
                Lernbereich ansehen →
              </a>
              <a
                href="/app/upload-project"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-center text-sm font-black text-white transition hover:border-bfl-orange/50 hover:bg-white/10"
              >
                Challenge Upload
              </a>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {learningFeatures.map((feature, index) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.62, delay: index * 0.08 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="rounded-lg border border-white/10 bg-black/25 p-6 backdrop-blur transition hover:border-bfl-teal/40 hover:bg-white/[0.06]"
              >
                <div className="mb-5 inline-flex rounded-full border border-bfl-teal/25 bg-bfl-teal/10 px-3 py-1 text-xs font-black text-bfl-teal">
                  {feature.badge}
                </div>
                <h3 className="text-2xl font-black">{feature.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{feature.text}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mt-8 rounded-lg border border-bfl-orange/15 bg-bfl-orange/[0.055] p-6 backdrop-blur"
        >
          <p className="text-lg font-bold leading-8 text-bfl-cream">
            Der Aha-Effekt für Jugendzentren: Das Angebot endet nicht nach dem
            Workshop. Die Jugendlichen können weiterlernen, üben, Videos
            anschauen, Aufgaben machen und ihre Entwicklung sichtbar machen —
            während das Jugendzentrum ein modernes digitales Kreativangebot
            bekommt.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
