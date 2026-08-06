import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const stations = [
  {
    label: "01",
    title: "Ankommen",
    text: "Der Einstieg fühlt sich nicht wie Unterricht an, sondern wie eine kreative Reise.",
  },
  {
    label: "02",
    title: "Lernen",
    text: "Jugendliche folgen Videos, Tutorials und Übungen direkt online.",
  },
  {
    label: "03",
    title: "Erschaffen",
    text: "Aus Stimme, Rhythmus und Ideen entstehen Challenges, Uploads und eigene Ergebnisse.",
  },
];

export function MauritiusJourney() {
  const ref = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const worldScale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const horizonY = useTransform(scrollYProgress, [0, 1], [-80, 40]);
  const beachY = useTransform(scrollYProgress, [0, 1], [90, -60]);
  const pathScale = useTransform(scrollYProgress, [0, 1], [0.72, 1.18]);
  const titleY = useTransform(scrollYProgress, [0, 0.5], [0, -90]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.48], [1, 0]);

  return (
    <section ref={ref} className="relative z-10 h-[260vh] bg-[#061018]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={{ scale: worldScale }}
          className="absolute inset-0 origin-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(125,211,252,0.65),transparent_30%),linear-gradient(180deg,#63d8ff_0%,#96e8ff_22%,#0ea5c8_43%,#056079_57%,#f8ecd0_58%,#fff7e0_76%,#d7a968_100%)]" />

          <motion.div
            style={{ y: horizonY }}
            className="absolute left-[-10%] top-[31%] h-[28%] w-[120%] opacity-80"
          >
            <div className="mauritius-wave absolute left-0 top-0 h-16 w-full rounded-[50%] bg-white/35 blur-sm" />
            <div className="mauritius-wave mauritius-wave-delay absolute left-0 top-10 h-20 w-full rounded-[50%] bg-cyan-100/25 blur-md" />
            <div className="absolute left-0 top-20 h-24 w-full bg-gradient-to-b from-cyan-200/40 to-transparent" />
          </motion.div>

          <motion.div
            style={{ y: beachY }}
            className="absolute inset-x-[-10%] bottom-[-18%] h-[52%] rounded-t-[50%] bg-[radial-gradient(circle_at_50%_0%,#fff8df_0%,#f6dfb2_35%,#c58b4e_100%)] shadow-[0_-40px_120px_rgba(255,255,255,0.25)]"
          >
            <div className="sand-shimmer absolute inset-0 rounded-t-[50%] opacity-50" />
          </motion.div>

          <motion.div
            style={{ scale: pathScale }}
            className="absolute bottom-[-10%] left-1/2 h-[75%] w-[34%] -translate-x-1/2 origin-bottom rounded-t-full bg-gradient-to-t from-white/40 via-white/15 to-transparent blur-[1px]"
          />

          <div className="absolute left-[8%] top-[42%] hidden lg:block">
            <div className="palm-sway h-72 w-5 origin-bottom rotate-[-10deg] rounded-full bg-gradient-to-b from-amber-800 to-amber-950" />
            <div className="palm-leaves absolute -left-24 -top-10 h-32 w-52 rounded-full bg-emerald-700/80 blur-[1px]" />
            <div className="palm-leaves absolute -left-10 -top-20 h-28 w-56 rotate-45 rounded-full bg-emerald-500/80 blur-[1px]" />
          </div>

          <div className="absolute right-[9%] top-[39%] hidden lg:block">
            <div className="palm-sway palm-sway-delay h-80 w-5 origin-bottom rotate-[12deg] rounded-full bg-gradient-to-b from-amber-800 to-amber-950" />
            <div className="palm-leaves absolute -left-24 -top-10 h-32 w-52 rounded-full bg-emerald-700/80 blur-[1px]" />
            <div className="palm-leaves absolute -left-14 -top-20 h-28 w-56 rotate-[-35deg] rounded-full bg-emerald-500/80 blur-[1px]" />
          </div>
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/55" />

        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="absolute left-1/2 top-[14%] w-[92%] max-w-5xl -translate-x-1/2 text-center"
        >
          <p className="mb-4 text-sm font-black uppercase tracking-[0.35em] text-cyan-100">
            Beatbox Future Lab
          </p>
          <h2 className="text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Lauf in eine kreative Lernwelt.
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-cyan-50/90 sm:text-xl">
            Eine digitale Experience aus Tutorials, Beatbox, Challenges und
            kreativen Online-Modulen — so lebendig, dass Jugendliche wirklich
            eintauchen.
          </p>
        </motion.div>

        <div className="absolute bottom-10 left-1/2 grid w-[92%] max-w-6xl -translate-x-1/2 gap-4 md:grid-cols-3">
          {stations.map((station, index) => (
            <motion.article
              key={station.title}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="rounded-[1.7rem] border border-white/15 bg-black/30 p-5 text-white shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-4 inline-flex rounded-full border border-cyan-200/25 bg-cyan-100/10 px-3 py-1 text-xs font-black text-cyan-100">
                {station.label}
              </div>
              <h3 className="text-2xl font-black">{station.title}</h3>
              <p className="mt-3 leading-7 text-cyan-50/80">{station.text}</p>
            </motion.article>
          ))}
        </div>

        <div className="absolute bottom-[36%] left-1/2 hidden -translate-x-1/2 md:block">
          <div className="walking-dot h-5 w-5 rounded-full bg-white shadow-[0_0_40px_rgba(255,255,255,0.95)]" />
        </div>

        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/15 bg-black/25 px-4 py-3 text-xs font-black uppercase tracking-[0.25em] text-white/80 backdrop-blur lg:block">
          Scroll to walk
        </div>
      </div>
    </section>
  );
}
