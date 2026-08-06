import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { OnlineLearningSection } from "../../components/public/OnlineLearningSection";
import { MauritiusJourney } from "../../components/public/MauritiusJourney";

type InfoContent = {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
};

const workshops = [
  {
    id: "workshop-beatbox",
    title: "Beatbox Workshop",
    tag: "Sound & Rhythm",
    text: "Jugendliche lernen Stimme, Atem, Rhythmus und Bühnenpräsenz als kreatives Ausdrucksmittel.",
  },
  {
    id: "workshop-media",
    title: "Future Media Lab",
    tag: "KI & Content",
    text: "Wir verbinden Musik, Storytelling, Videoideen und moderne KI-Tools zu einem kreativen Medienlabor.",
  },
  {
    id: "workshop-performance",
    title: "Performance & Team Challenge",
    tag: "Gruppe & Bühne",
    text: "Aus einzelnen Sounds entsteht ein gemeinsames Ergebnis: Auftritt, Challenge oder Abschluss-Show.",
  },
];

const impact = [
  { id: "impact-confidence", title: "Selbstvertrauen stärken" },
  { id: "impact-creativity", title: "Kreativität aktivieren" },
  { id: "impact-media", title: "Medienkompetenz fördern" },
  { id: "impact-team", title: "Teamgefühl aufbauen" },
];

const steps = [
  { id: "step-request", title: "Anfrage senden" },
  { id: "step-goal", title: "Workshop-Ziel klären" },
  { id: "step-plan", title: "Termin & Format planen" },
  { id: "step-session", title: "Beatbox Future Lab durchführen" },
];

const labModules = [
  { id: "module-beat", title: "Beat", subtitle: "Rhythmus & Timing" },
  { id: "module-voice", title: "Voice", subtitle: "Stimme & Ausdruck" },
  { id: "module-ai", title: "AI", subtitle: "Kreative Tools" },
];

const infoContent: Record<string, InfoContent> = {
  "hero-main": {
    eyebrow: "Beatbox Future Lab",
    title: "Was ist das eigentlich?",
    description:
      "Beatbox Future Lab ist ein modernes Workshop-Format für Jugendzentren, Schulen und Kulturorte. Es verbindet Beatbox, Stimme, Gruppenenergie, Medienideen und einfache KI-Impulse zu einem Erlebnis, bei dem Jugendliche aktiv erschaffen statt nur konsumieren.",
    points: [
      "Niedrigschwelliger Einstieg ohne Vorkenntnisse",
      "Direktes Mitmachen statt Frontalunterricht",
      "Kreative Ergebnisse, die Jugendliche zeigen können",
      "Flexibel als Einzelworkshop, Projektwoche oder Ferienprogramm",
    ],
  },
  "module-beat": {
    eyebrow: "Modul",
    title: "Beat: Rhythmus, Timing und Körpergefühl",
    description:
      "Im Beat-Modul lernen Jugendliche einfache Grundsounds, Rhythmusmuster und Timing. Der Fokus liegt nicht auf Perfektion, sondern auf Mut, Wiederholung, Groove und Spaß.",
    points: [
      "Kick, Hi-Hat, Snare und einfache Patterns",
      "Call-and-Response Übungen",
      "Gruppenrhythmus statt Leistungsdruck",
      "Ideal auch für stille oder zurückhaltende Jugendliche",
    ],
  },
  "module-voice": {
    eyebrow: "Modul",
    title: "Voice: Stimme als Instrument",
    description:
      "Hier geht es um Stimme, Ausdruck, Präsenz und Selbstbewusstsein. Die Jugendlichen merken, dass ihre eigene Stimme ein Werkzeug ist — nicht nur zum Reden, sondern zum Gestalten.",
    points: [
      "Stimmkontrolle und Atem",
      "Mut zum Ausprobieren",
      "Bühnenpräsenz in kleinen Schritten",
      "Stärkung von Ausdruck und Auftreten",
    ],
  },
  "module-ai": {
    eyebrow: "Modul",
    title: "AI: Kreative Medienideen mit modernen Tools",
    description:
      "Das KI-Modul zeigt Jugendlichen, wie moderne Tools kreativ genutzt werden können: für Ideen, Texte, Storyboards, Content-Konzepte oder kleine digitale Projekte.",
    points: [
      "KI als Kreativwerkzeug statt Spielerei",
      "Ideen für Videos, Texte und Challenges",
      "Reflexion über Chancen und Grenzen",
      "Medienkompetenz praktisch statt trocken erklärt",
    ],
  },
  "workshop-beatbox": {
    eyebrow: "Workshop",
    title: "Beatbox Workshop",
    description:
      "Der Beatbox Workshop ist der Kern des Formats. Jugendliche lernen Sounds, Rhythmen und kleine Routinen. Ziel ist ein schneller Erfolgsmoment, der motiviert und Selbstvertrauen aufbaut.",
    points: [
      "Geeignet für Anfänger und gemischte Gruppen",
      "Dauer flexibel: 60 Minuten bis Projekttag",
      "Kein Instrument notwendig",
      "Abschluss möglich mit Mini-Performance",
    ],
  },
  "workshop-media": {
    eyebrow: "Workshop",
    title: "Future Media Lab",
    description:
      "Dieses Format verbindet Beatbox mit Medien, Storytelling und KI. Aus Sounds entstehen Ideen für Videos, Clips, Challenges oder digitale Präsentationen.",
    points: [
      "Content-Ideen für TikTok, Instagram oder Projektseiten",
      "Storytelling und kreative Konzepte",
      "Einführung in KI-gestützte Ideenfindung",
      "Gut für Jugendzentren mit Medienraum oder Projektfokus",
    ],
  },
  "workshop-performance": {
    eyebrow: "Workshop",
    title: "Performance & Team Challenge",
    description:
      "Hier steht das gemeinsame Ergebnis im Mittelpunkt. Die Gruppe entwickelt eine kleine Performance, Challenge oder Abschluss-Show.",
    points: [
      "Teamarbeit und Rollenverteilung",
      "Bühnenmut ohne Zwang",
      "Gemeinsames Erfolgserlebnis",
      "Stark für Ferienprogramme und Events",
    ],
  },
  "impact-confidence": {
    eyebrow: "Wirkung",
    title: "Selbstvertrauen stärken",
    description:
      "Beatbox ist direkt, körperlich und niedrigschwellig. Jugendliche erleben schnell: Ich kann etwas erzeugen, ich kann mich zeigen, ich kann Teil einer Gruppe sein.",
    points: [
      "Schnelle Erfolgserlebnisse",
      "Positive Gruppendynamik",
      "Mut durch kleine Schritte",
      "Keine teure Ausrüstung notwendig",
    ],
  },
  "impact-creativity": {
    eyebrow: "Wirkung",
    title: "Kreativität aktivieren",
    description:
      "Das Format öffnet Räume für eigene Ideen. Jugendliche bauen aus Stimme, Rhythmus und Medienimpulsen eigene kleine Ergebnisse.",
    points: [
      "Freies Ausprobieren",
      "Eigene Sounds und Patterns",
      "Kombination aus Musik und Medien",
      "Kreative Aufgaben statt trockener Theorie",
    ],
  },
  "impact-media": {
    eyebrow: "Wirkung",
    title: "Medienkompetenz fördern",
    description:
      "Medienkompetenz entsteht hier nicht durch Belehrung, sondern durch Anwendung: Ideen entwickeln, Content verstehen, KI kritisch nutzen und kreative Grenzen erkennen.",
    points: [
      "KI-Tools praktisch verstehen",
      "Content-Ideen bewusst entwickeln",
      "Reflexion über digitale Wirkung",
      "Kreativer Umgang mit Technologie",
    ],
  },
  "impact-team": {
    eyebrow: "Wirkung",
    title: "Teamgefühl aufbauen",
    description:
      "Aus einzelnen Sounds wird ein gemeinsames Ergebnis. Genau dadurch entsteht Gruppengefühl: Jede Person trägt etwas bei.",
    points: [
      "Gruppenübungen",
      "Call-and-Response",
      "Gemeinsame Mini-Performance",
      "Stärkung von Kommunikation und Zusammenhalt",
    ],
  },
  "step-request": {
    eyebrow: "Ablauf",
    title: "1. Anfrage senden",
    description:
      "Ein Jugendzentrum, eine Schule oder ein Träger stellt eine Anfrage. Danach wird geklärt, welche Zielgruppe, welcher Zeitraum und welches Format sinnvoll sind.",
    points: [
      "Einzeltermin oder Projektformat",
      "Altersgruppe und Gruppengröße klären",
      "Ort und technische Möglichkeiten prüfen",
      "Ziel des Angebots festlegen",
    ],
  },
  "step-goal": {
    eyebrow: "Ablauf",
    title: "2. Workshop-Ziel klären",
    description:
      "Nicht jede Gruppe braucht dasselbe. Manche brauchen Energie, andere Medienkompetenz, andere ein Bühnenformat. Deshalb wird das Ziel vorher sauber definiert.",
    points: [
      "Kreativität",
      "Selbstvertrauen",
      "Medienprojekt",
      "Ferienprogramm oder Abschluss-Show",
    ],
  },
  "step-plan": {
    eyebrow: "Ablauf",
    title: "3. Termin & Format planen",
    description:
      "Danach wird das passende Format geplant: kurze Session, Tagesworkshop, Projektwoche oder wiederkehrendes Angebot.",
    points: [
      "60–120 Minuten Session",
      "Halbtags- oder Ganztagsworkshop",
      "Ferienprogramm",
      "Projektwoche oder Eventformat",
    ],
  },
  "step-session": {
    eyebrow: "Ablauf",
    title: "4. Future Lab durchführen",
    description:
      "Vor Ort entsteht eine aktive, moderne Workshop-Erfahrung. Ziel ist, dass Jugendliche nicht nur teilnehmen, sondern ein echtes Erlebnis mitnehmen.",
    points: [
      "Warm-up",
      "Beatbox-Grundlagen",
      "Gruppen-Challenge",
      "Optional: Content-/KI-/Medienimpuls",
    ],
  },
};

function FloatingOrb({ className }: { className: string }) {
  return <div className={`pointer-events-none absolute rounded-full blur-3xl ${className}`} />;
}

function InfoModal({
  info,
  onClose,
}: {
  info: InfoContent | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {info && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Infofenster schließen"
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-white/15 bg-[#080817]/95 p-7 text-white shadow-[0_0_90px_rgba(34,211,238,0.18)] backdrop-blur-xl sm:p-9"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/10 via-transparent to-fuchsia-500/10" />

            <div className="relative">
              <div className="mb-5 flex items-start justify-between gap-6">
                <div>
                  <p className="mb-3 text-xs font-black uppercase tracking-[0.3em] text-cyan-300">
                    {info.eyebrow}
                  </p>
                  <h3 className="text-3xl font-black tracking-tight sm:text-4xl">
                    {info.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 transition hover:bg-white/10"
                >
                  Schließen
                </button>
              </div>

              <p className="text-base leading-8 text-slate-300 sm:text-lg">
                {info.description}
              </p>

              <div className="mt-7 grid gap-3">
                {info.points.map((point) => (
                  <div
                    key={point}
                    className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.9)]" />
                    <p className="font-medium leading-7 text-slate-200">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="/contact" className="cta-border-animated group rounded-full">
                  <span className="rounded-full bg-white px-6 py-3 text-sm font-black text-slate-950 transition group-hover:bg-cyan-50">
                    Anfrage senden →
                  </span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-black text-white transition hover:bg-white/10"
                >
                  Zurück zur Seite
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function HomePage() {
  const [activeInfoId, setActiveInfoId] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);

  const activeInfo = activeInfoId ? infoContent[activeInfoId] : null;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <div className="cinematic-grid absolute inset-0 opacity-50" />
      <div className="grain-overlay absolute inset-0 opacity-[0.08]" />

      <FloatingOrb className="-left-24 top-10 h-80 w-80 bg-cyan-500/30" />
      <FloatingOrb className="right-0 top-64 h-96 w-96 bg-fuchsia-500/20" />
      <FloatingOrb className="bottom-20 left-1/3 h-96 w-96 bg-violet-600/20" />

      <InfoModal info={activeInfo} onClose={() => setActiveInfoId(null)} />

      <MauritiusJourney />

      <section
        ref={heroRef}
        className="relative flex min-h-[92vh] items-center px-6 py-24 sm:px-10 lg:px-20"
      >
        <motion.button
          type="button"
          onClick={() => setActiveInfoId("hero-main")}
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute right-[-120px] top-24 z-10 hidden h-[520px] w-[520px] rounded-full border border-cyan-300/20 text-left transition hover:border-cyan-300/50 lg:block"
          aria-label="Mehr Informationen zum Beatbox Future Lab öffnen"
        >
          <div className="sound-ring absolute inset-10 rounded-full border border-fuchsia-300/20" />
          <div className="sound-ring sound-ring-delay absolute inset-24 rounded-full border border-cyan-300/20" />
          <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 shadow-[0_0_80px_rgba(0,229,255,0.45)]" />
          <span className="absolute left-1/2 top-[62%] -translate-x-1/2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-cyan-100 backdrop-blur">
            Klick mich
          </span>
        </motion.button>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              type="button"
              onClick={() => setActiveInfoId("hero-main")}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-left text-sm text-cyan-100 shadow-2xl backdrop-blur transition hover:border-cyan-300/50 hover:bg-white/10"
            >
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,1)]" />
              Kreative Workshops für Jugendzentren, Schulen & Kulturorte
              <span className="text-xs text-cyan-300">Mehr erfahren</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveInfoId("hero-main")}
              className="block text-left"
            >
              <h1 className="max-w-5xl text-5xl font-black leading-[0.92] tracking-tight sm:text-6xl lg:text-8xl">
                Beatbox{" "}
                <span className="text-gradient-shift block">Future Lab</span>
              </h1>
            </button>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Eine animierte Workshop-Erfahrung aus Beatbox, Stimme, Medien,
              KI-Impulsen und Gruppenenergie — gebaut für Jugendliche, die nicht
              nur zuhören, sondern selbst erschaffen sollen.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="/contact" className="cta-border-animated group rounded-full">
                <span className="rounded-full bg-white px-7 py-4 text-sm font-bold text-slate-950 transition group-hover:bg-cyan-50">
                  Workshop anfragen →
                </span>
              </a>

              <a
                href="/kontakt"
                className="rounded-full border border-white/15 bg-white/5 px-7 py-4 text-center text-sm font-bold text-white backdrop-blur transition hover:border-cyan-300/50 hover:bg-white/10"
              >
                Angebote ansehen
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-fuchsia-500/10" />

              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveInfoId("hero-main")}
                    className="text-left"
                  >
                    <p className="text-sm text-slate-400">Live Energy</p>
                    <h2 className="text-2xl font-black transition hover:text-cyan-200">
                      Sound Lab Session
                    </h2>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveInfoId("hero-main")}
                    className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-200 transition hover:bg-cyan-300/20"
                  >
                    ACTIVE
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveInfoId("hero-main")}
                  className="flex h-56 w-full items-end justify-center gap-2 rounded-3xl border border-white/10 bg-black/25 p-6 transition hover:border-cyan-300/40"
                  aria-label="Mehr Informationen zur Sound Lab Session öffnen"
                >
                  {Array.from({ length: 34 }).map((_, index) => (
                    <motion.div
                      key={index}
                      className="w-2 rounded-full bg-gradient-to-t from-cyan-300 to-fuchsia-300"
                      animate={{
                        height: [
                          20 + ((index * 7) % 70),
                          70 + ((index * 11) % 110),
                          24 + ((index * 5) % 80),
                        ],
                      }}
                      transition={{
                        duration: 1.2 + (index % 6) * 0.12,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </button>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {labModules.map((item, index) => (
                    <motion.button
                      type="button"
                      key={item.id}
                      onClick={() => setActiveInfoId(item.id)}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 + index * 0.12 }}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/10"
                    >
                      <p className="text-xs text-slate-400">{item.subtitle}</p>
                      <p className="mt-1 font-black">{item.title}</p>
                      <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                        Klick
                      </p>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="workshops" className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="mb-12 max-w-3xl"
          >
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
              Angebote
            </p>
            <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
              Workshops, die sich nicht wie Unterricht anfühlen.
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {workshops.map((workshop, index) => (
              <motion.button
                type="button"
                key={workshop.title}
                onClick={() => setActiveInfoId(workshop.id)}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
                whileHover={{ y: -10, scale: 1.015 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 text-left shadow-2xl backdrop-blur transition hover:border-cyan-300/40"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-fuchsia-500/10 opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-8 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-200">
                    {workshop.tag}
                  </div>
                  <h3 className="text-2xl font-black">{workshop.title}</h3>
                  <p className="mt-4 leading-7 text-slate-300">{workshop.text}</p>
                  <p className="mt-7 text-xs font-black uppercase tracking-[0.25em] text-cyan-300">
                    Details öffnen →
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-8 backdrop-blur"
          >
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-fuchsia-300">
              Wirkung
            </p>
            <h2 className="text-4xl font-black tracking-tight">
              Mehr als Musik. Ein kreativer Zugang zu Ausdruck, Mut und Medien.
            </h2>
            <p className="mt-6 leading-8 text-slate-300">
              Das Format funktioniert besonders gut für Jugendzentren, weil es
              niedrigschwellig startet: keine Vorkenntnisse, keine teure Technik,
              direktes Mitmachen und ein sichtbares Ergebnis.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {impact.map((item, index) => (
              <motion.button
                type="button"
                key={item.id}
                onClick={() => setActiveInfoId(item.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="rounded-[1.7rem] border border-white/10 bg-black/25 p-6 text-left backdrop-blur transition hover:-translate-y-1 hover:border-fuchsia-300/40 hover:bg-white/[0.06]"
              >
                <div className="mb-5 h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-300/30 to-fuchsia-400/30 shadow-[0_0_35px_rgba(34,211,238,0.25)]" />
                <h3 className="text-xl font-black">{item.title}</h3>
                <p className="mt-4 text-xs font-black uppercase tracking-[0.25em] text-fuchsia-300">
                  Mehr Infos →
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.03] p-8 shadow-2xl backdrop-blur lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
                Ablauf
              </p>
              <h2 className="text-4xl font-black tracking-tight">
                Von der Anfrage zur fertigen Session.
              </h2>
            </div>

            <div className="grid gap-4">
              {steps.map((step, index) => (
                <motion.button
                  type="button"
                  key={step.id}
                  onClick={() => setActiveInfoId(step.id)}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="flex items-center gap-5 rounded-2xl border border-white/10 bg-black/20 p-5 text-left transition hover:translate-x-1 hover:border-cyan-300/40 hover:bg-white/[0.06]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-sm font-black text-slate-950">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-lg font-bold">{step.title}</p>
                    <p className="mt-1 text-xs font-black uppercase tracking-[0.25em] text-cyan-300">
                      Details öffnen
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>


      <OnlineLearningSection />

      <section className="relative z-10 px-6 pb-28 pt-10 sm:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-8 text-center shadow-2xl backdrop-blur lg:p-14"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-fuchsia-300">
            Jetzt starten
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
            Bring das Future Lab in dein Jugendzentrum.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Ideal für Workshops, Ferienprogramme, Projektwochen, Kulturangebote
            und kreative Gruppenformate.
          </p>

          <div className="mt-10">
            <a href="/contact" className="cta-border-animated group rounded-full">
              <span className="rounded-full bg-white px-8 py-4 text-sm font-black text-slate-950 transition group-hover:bg-cyan-50">
                Anfrage senden →
              </span>
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

export default HomePage;
