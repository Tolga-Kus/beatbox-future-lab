-- Extend bfl_courses with rich learning module fields
-- for the structured Beatbox Workshop curriculum

alter table public.bfl_courses
  add column if not exists learning_objective text,
  add column if not exists exercise_description text,
  add column if not exists challenge_text text,
  add column if not exists reflection_question text,
  add column if not exists duration_minutes integer default 45,
  add column if not exists difficulty text default 'beginner'
    check (difficulty in ('beginner', 'intermediate', 'advanced')),
  add column if not exists module_number integer,
  add column if not exists video_url text;

-- Seed the 10 official Beatbox Future Lab workshop modules
-- (upsert by slug to be idempotent)

insert into public.bfl_courses (
  title, slug, description, level, difficulty, is_published,
  sort_order, module_number, duration_minutes,
  learning_objective, exercise_description, challenge_text, reflection_question
)
values
  (
    'Stimme als Instrument',
    'stimme-als-instrument',
    'Wir entdecken, was die menschliche Stimme alles kann – ohne Hilfsmittel. Beatbox beginnt hier.',
    'beginner', 'beginner', true, 1, 1, 45,
    'Du verstehst, dass deine Stimme ein vollständiges Instrument ist und lernst erste bewusste Klangübungen.',
    '1. Summe ein einzelnes "Mhm" – spür die Vibration in der Brust. 2. Forme mit Lippen und Zunge verschiedene Vokale langsam und deutlich. 3. Wechsle zwischen Flüstern, normaler Stimme und Singen – was verändert sich?',
    'Erstelle eine 10-Sekunden-Stimm-Reise: von tief nach hoch, von leise nach laut – ganz ohne Worte.',
    'Welcher Klang hat dich heute überrascht, den du gar nicht wusstest, dass du ihn machen kannst?'
  ),
  (
    'Bass, Hi-Hat & Snare',
    'bass-hihat-snare',
    'Die drei Grundsounds des Beatbox. Mit diesen drei Bausteinen lässt sich schon ein komplettes Drumset simulieren.',
    'beginner', 'beginner', true, 2, 2, 45,
    'Du kannst die drei Grundsounds (B-Sound, T-Sound, K-Sound) sauber einzeln produzieren.',
    '1. "B-Sound" – Lippen fest zusammen, kleiner Luftstoß (Bass Drum). 2. "T-Sound" – Zunge an Gaumen, kurzes Zischen (Hi-Hat). 3. "K-Sound" – Gaumen-Knacken (Snare). 4. Übe jeden Sound 20x einzeln.',
    'Produziere alle drei Sounds 5x hintereinander, jeweils mit einer kurzen Pause dazwischen – klar und sauber.',
    'Welcher der drei Sounds war am schwierigsten? Warum, glaubst du?'
  ),
  (
    'Rhythmus und Timing',
    'rhythmus-und-timing',
    'Sounds alleine reichen nicht. Timing ist alles – hier lernen wir, im Takt zu bleiben.',
    'beginner', 'beginner', true, 3, 3, 45,
    'Du kannst einen gleichmäßigen 4/4-Puls halten und Sounds darin platzieren.',
    '1. Klopfe mit dem Fuß einen gleichmäßigen Beat. 2. Füge dabei den B-Sound auf Schlag 1 und 3 ein. 3. Füge den T-Sound auf jede Zählzeit ein. 4. Kombiniere alle drei Sounds im 4/4-Takt.',
    'Halte einen 4/4-Beat für 30 Sekunden stabil, während du mitzählst (1-2-3-4-1-2-3-4...).',
    'Was passiert mit deinem Timing, wenn du dich verlierst – und wie findest du zurück?'
  ),
  (
    'Erste Patterns',
    'erste-patterns',
    'Jetzt bauen wir erste echte Beatbox-Patterns aus den gelernten Sounds.',
    'beginner', 'beginner', true, 4, 4, 60,
    'Du kannst mindestens zwei verschiedene Basis-Patterns kombinieren und wiederholen.',
    '1. Pattern A: B-T-K-T (Bass – Hi-Hat – Snare – Hi-Hat). 2. Pattern B: B-B-K-T. 3. Übe Pattern A 10x langsam. 4. Erhöhe das Tempo schrittweise. 5. Wechsle zwischen A und B.',
    'Zeige Pattern A 4x hintereinander im Tempo, das sich für dich richtig anfühlt.',
    'Welches Pattern hat sich am natürlichsten angefühlt – und warum?'
  ),
  (
    'Call & Response',
    'call-and-response',
    'Beatbox ist Kommunikation. In dieser Einheit lernen wir das Grundprinzip des musikalischen Dialogs.',
    'beginner', 'intermediate', true, 5, 5, 45,
    'Du kannst auf einen vorgegebenen Beatbox-Rhythmus antworten und selbst einen Call gestalten.',
    '1. Betreuer gibt einen kurzen Beat vor (4 Takte). 2. Gruppe antwortet mit dem gleichen Beat. 3. Betreuer variiert leicht – wer folgt mit? 4. Einzelne Jugendliche geben eigene Calls vor.',
    'Gib in der Gruppe einen eigenen 4-Takt-Call vor – die anderen antworten. Dann Wechsel.',
    'Wie hat es sich angefühlt, die Gruppe zu führen – und ihr zu folgen?'
  ),
  (
    'Freestyle-Aufbau',
    'freestyle-aufbau',
    'Vom Pattern zum Freestyle. Hier lernen wir, spontan und kreativ zu beatboxen.',
    'intermediate', 'intermediate', true, 6, 6, 60,
    'Du kannst spontan Sounds kombinieren, ohne ein festes Pattern, und dabei im Rhythmus bleiben.',
    '1. 1 Minute: nur B-Sounds frei einsetzen. 2. 1 Minute: B + T kombinieren. 3. 1 Minute: alle drei Sounds frei. 4. 2 Minuten: voller Freestyle.',
    'Beatboxe 30 Sekunden frei – kein vorbereitetes Pattern. Starte einfach.',
    'Was hat dich in deinem Freestyle überrascht? Was würdest du nächstes Mal anders machen?'
  ),
  (
    'Mikrofontechnik',
    'mikrofontechnik',
    'Das Mikrofon ist kein Feind – wenn man weiß, wie man damit umgeht.',
    'intermediate', 'intermediate', true, 7, 7, 45,
    'Du weißt, wie du ein Mikrofon richtig hältst, welche Abstände für verschiedene Sounds gut sind, und vermeidest Popping.',
    '1. Übe den B-Sound ohne Mikrofon. 2. Halte das Mikrofon dicht – wie klingt es? 3. Halte es weiter weg – Unterschied? 4. Lerne die "Cup Technique" für Bassresonanz.',
    'Nimm einen deiner gelernten Beats mit dem Mikrofon auf – Abstand und Technik selbst wählen.',
    'Was hat sich durch das Mikrofon in deinem Sound verändert?'
  ),
  (
    'Gruppenperformance',
    'gruppenperformance',
    'Beatbox ist auch ein Gemeinschaftserlebnis. Hier planen und proben wir eine kurze Gruppenperformance.',
    'intermediate', 'intermediate', true, 8, 8, 60,
    'Du kannst als Teil einer Gruppe eine kurze Performance aufbauen, in der alle eine Rolle haben.',
    '1. Gruppe teilt sich auf: Bass-Gruppe, Hi-Hat-Gruppe, Snare-Gruppe. 2. Jede Gruppe übt ihre Rolle. 3. Alle zusammen – 2 Minuten halten. 4. Füge einen Solisten ein.',
    'Führt als Gruppe eine 1-Minuten-Performance durch, in der jedes Mitglied mindestens einen kurzen Solo-Moment hat.',
    'Was war die größte Herausforderung, als Gruppe synchron zu bleiben?'
  ),
  (
    'Aufnahme & Upload',
    'aufnahme-upload',
    'Dein Beat soll raus in die Welt. Wir lernen, wie man sauber aufnimmt und hochlädt.',
    'intermediate', 'advanced', true, 9, 9, 45,
    'Du kannst eine kurze Beatbox-Aufnahme selbst erstellen, die du stolz hochladen würdest.',
    '1. Wähle deinen besten Beat aus den letzten Stunden. 2. Übe ihn 5x hintereinander. 3. Nimm ihn auf (Smartphone, ruhige Umgebung). 4. Höre ihn gemeinsam an.',
    'Lade deinen Beat im Beatbox Future Lab hoch. Titel und kurze Beschreibung nicht vergessen.',
    'Wie fühlt es sich an, deinen Beat nach draußen zu teilen?'
  ),
  (
    'Abschluss-Challenge',
    'abschluss-challenge',
    'Der krönende Abschluss: Deine persönliche Beatbox-Performance für das Future Lab.',
    'advanced', 'advanced', true, 10, 10, 60,
    'Du präsentierst einen zusammenhängenden 30–60 Sekunden Beat, der zeigt, was du gelernt hast.',
    '1. Rückblick: welche Sounds und Patterns magst du am liebsten? 2. Baue daraus eine kurze Performance. 3. Übe sie mindestens 3x. 4. Präsentiere sie der Gruppe.',
    'Deine Abschluss-Challenge: 30–60 Sekunden Beatbox-Performance – eigener Stil, eigene Wahl.',
    'Was hast du über dich und deine Stimme gelernt – was nimmst du mit?'
  )
on conflict (slug) do update
  set
    description = excluded.description,
    learning_objective = excluded.learning_objective,
    exercise_description = excluded.exercise_description,
    challenge_text = excluded.challenge_text,
    reflection_question = excluded.reflection_question,
    duration_minutes = excluded.duration_minutes,
    difficulty = excluded.difficulty,
    module_number = excluded.module_number,
    sort_order = excluded.sort_order,
    is_published = excluded.is_published;
