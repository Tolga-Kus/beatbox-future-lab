-- ============================================================
-- Beatbox Future Lab — Migration 003: Seed Content
-- ============================================================

-- ============================================================
-- BADGES
-- ============================================================
INSERT INTO badges (id, title, description, icon, color, points_required) VALUES
  ('b1000000-0000-0000-0000-000000000001', 'First Beat',         'Du hast deinen ersten Beat produziert!',                         '🥁', 'cyan',    0),
  ('b1000000-0000-0000-0000-000000000002', 'Friday Live Starter','Du warst bei deiner ersten Friday Live Session dabei!',           '🎙️', 'violet',  0),
  ('b1000000-0000-0000-0000-000000000003', 'KI Creator',         'Du hast eine KI-Aufgabe abgeschlossen.',                         '🤖', 'magenta', 0),
  ('b1000000-0000-0000-0000-000000000004', 'Social Safety',      'Du hast den Social-Media-Sicherheitscheck bestanden.',           '🛡️', 'green',   0),
  ('b1000000-0000-0000-0000-000000000005', 'Team Player',        'Du hast an einem Gruppenprojekt teilgenommen.',                  '🤝', 'cyan',    0),
  ('b1000000-0000-0000-0000-000000000006', 'Upload Hero',        'Du hast dein erstes Projekt hochgeladen.',                      '🚀', 'orange',  0),
  ('b1000000-0000-0000-0000-000000000007', 'Challenge Completed','Du hast eine Monats-Challenge abgeschlossen!',                   '🏆', 'violet',  100),
  ('b1000000-0000-0000-0000-000000000008', 'Future Artist',      'Du hast alle 4 Kreativpfade abgeschlossen.',                    '🎨', 'magenta', 500),
  ('b1000000-0000-0000-0000-000000000009', 'Beatbox Rookie',     'Du hast die ersten 3 Module abgeschlossen.',                    '⭐', 'cyan',    300),
  ('b1000000-0000-0000-0000-000000000010', 'Community Helper',   'Du hast anderen Jugendlichen im Forum geholfen.',               '💬', 'green',   0);

-- ============================================================
-- WEEKLY MODULES (10 Wochen)
-- ============================================================
INSERT INTO weekly_modules (id, title, description, week_number, release_date, plan_required, video_url, duration_minutes, difficulty, checklist, note_prompts, points, badge_id, is_published) VALUES

('m1000000-0000-0000-0000-000000000001',
 'Willkommen im Beatbox Future Lab',
 'Lerne die Grundlagen: Was ist Beatbox? Warum ist es wichtig? Wie funktioniert diese Plattform? Tolga stellt sich vor und erklärt, was dich in den nächsten Wochen erwartet.',
 1, CURRENT_DATE,
 'future_lab', '', 20, 'beginner',
 '["Intro-Video ansehen", "Profil-Alias erstellen", "Erstes Notiz schreiben", "Friday Live Lab öffnen", "Willkommens-Challenge starten"]'::JSONB,
 '["Was erhoffst du dir von Beatbox Future Lab?", "Welchen Künstlernamen willst du dir geben?", "Was weißt du schon über Beatbox?"]'::JSONB,
 50, 'b1000000-0000-0000-0000-000000000001', TRUE),

('m1000000-0000-0000-0000-000000000002',
 'Kick, Hi-Hat, Snare — dein erster Beat',
 'Die drei Grundsounds des Beatboxings: Kick (der Bassdrum-Sound), Hi-Hat (der Hi-Hat-Sound) und Snare (der Snare-Sound). Tolga zeigt dir Schritt für Schritt, wie du jeden Sound produzierst.',
 2, CURRENT_DATE - INTERVAL '7 days',
 'future_lab', '', 25, 'beginner',
 '["Kick-Sound üben (10 Minuten)", "Hi-Hat-Sound üben (10 Minuten)", "Snare-Sound üben (10 Minuten)", "Alle drei Sounds kombinieren", "Ersten Beat aufnehmen (Handy reicht!)"]'::JSONB,
 '["Welcher Sound war am leichtesten für dich?", "Welcher Sound war am schwersten?", "Wie fühlt sich dein erster Beat an?"]'::JSONB,
 100, 'b1000000-0000-0000-0000-000000000001', TRUE),

('m1000000-0000-0000-0000-000000000003',
 'Von einzelnen Sounds zum echten Beat',
 'Jetzt kombinierst du Kick, Hi-Hat und Snare zu einem vollständigen Beat-Pattern. Lerne Rhythmus, Timing und wie du deinen eigenen Stil findest.',
 3, CURRENT_DATE + INTERVAL '7 days',
 'future_lab', '', 30, 'beginner',
 '["Beat-Pattern Kick+Snare üben", "Hi-Hat hinzufügen", "4-Takt-Schleife üben", "Beat 60 Sekunden durchhalten", "Aufnahme hochladen"]'::JSONB,
 '["Was macht deinen Beat besonders?", "Welchen Musikstil klingt dein Beat an?"]'::JSONB,
 100, NULL, TRUE),

('m1000000-0000-0000-0000-000000000004',
 'Bass, Stimme und Spezialeffekte',
 'Erweitere dein Repertoire: Bass-Sound, Vocal-Sounds und erste Spezialeffekte. Tolga zeigt dir, wie Beatboxer ihren Sounds Leben einhauchen.',
 4, CURRENT_DATE + INTERVAL '14 days',
 'future_lab', '', 35, 'intermediate',
 '["Bass-Sound lernen", "Vocal-Sounds erkunden", "Ersten Spezialeffekt üben", "Alle Sounds in einem Beat kombinieren", "Lieblingseffekt aufschreiben"]'::JSONB,
 '["Welcher Effekt ist dein Favorit?", "Wie klingt dein Beat jetzt anders als in Woche 2?"]'::JSONB,
 150, NULL, FALSE),

('m1000000-0000-0000-0000-000000000005',
 'Künstlername & KI-Ideen',
 'Kreative Identität: Finde deinen Künstlernamen, entwickle mit KI-Tools kreative Ideen für dein Image und lerne, wie du dich als Künstler präsentieren kannst.',
 5, CURRENT_DATE + INTERVAL '21 days',
 'future_lab', '', 25, 'beginner',
 '["Künstlernamen-Ideen sammeln (3 Optionen)", "KI-Prompt für Namensfindung nutzen", "Lieblingsname auswählen", "Kurze Künstler-Bio schreiben", "Style-Beschreibung erstellen"]'::JSONB,
 '["Was bedeutet dein Künstlername für dich?", "Welche Künstler inspirieren deinen Stil?"]'::JSONB,
 100, 'b1000000-0000-0000-0000-000000000003', FALSE),

('m1000000-0000-0000-0000-000000000006',
 'Social Media sicher und kreativ',
 'Lerne, wie du Social Media sicher und kreativ nutzt. Datenschutz, sichere Captions, was du posten kannst und was nicht — und wie du trotzdem kreativ bleibst.',
 6, CURRENT_DATE + INTERVAL '28 days',
 'future_lab', '', 30, 'beginner',
 '["Social-Media-Sicherheitscheck lesen", "Was darf ich posten? Quiz", "Sichere Caption schreiben", "Datenschutz-Checkliste durchgehen", "Betreuer-Freigabe holen"]'::JSONB,
 '["Was hast du über Social-Media-Sicherheit gelernt?", "Was würdest du niemals posten?"]'::JSONB,
 100, 'b1000000-0000-0000-0000-000000000004', FALSE),

('m1000000-0000-0000-0000-000000000007',
 '15-Sekunden-Video-Konzept',
 'Entwickle das Konzept für dein erstes 15-Sekunden-Beatbox-Video. Storytelling, Kamerawinkel, Schnitt-Ideen — alles was du brauchst, um viral zu gehen.',
 7, CURRENT_DATE + INTERVAL '35 days',
 'future_lab', '', 35, 'intermediate',
 '["Video-Konzept skizzieren", "Location auswählen", "Beat auswählen", "Video drehen (15 Sek.)", "Betreuer zeigen und Feedback holen"]'::JSONB,
 '["Was ist die Message deines Videos?", "Wen willst du damit ansprechen?"]'::JSONB,
 150, NULL, FALSE),

('m1000000-0000-0000-0000-000000000008',
 'Gruppenbeat und Team-Challenge',
 'Beatbox ist auch Teamwork! Entwickelt zusammen einen Gruppenbeat, teilt Sounds auf und präsentiert euer Ergebnis beim Friday Live Lab.',
 8, CURRENT_DATE + INTERVAL '42 days',
 'future_lab', '', 40, 'intermediate',
 '["Gruppe bilden (2–4 Personen)", "Rollen verteilen", "Gruppenbeat entwickeln", "5 Minuten Probe", "Gruppenaufnahme hochladen"]'::JSONB,
 '["Wie war die Zusammenarbeit?", "Was hat deine Gruppe besonders gemacht?"]'::JSONB,
 200, 'b1000000-0000-0000-0000-000000000005', FALSE),

('m1000000-0000-0000-0000-000000000009',
 'Digitale Künstlerseite',
 'Erstelle deine digitale Künstlerseite: Profil-Bild-Idee, Bio, Social Links, Beatbox-Stil. Alles wird von deinem Betreuer geprüft, bevor es veröffentlicht wird.',
 9, CURRENT_DATE + INTERVAL '49 days',
 'future_lab_ultra', '', 30, 'intermediate',
 '["Profil-Bild-Idee erstellen", "Künstler-Bio finalisieren", "Beatbox-Stil beschreiben", "Lieblingsbeats hinzufügen", "Betreuer-Freigabe beantragen"]'::JSONB,
 '["Was soll dein Profil über dich sagen?", "Welches Projekt bist du am stolzesten auf?"]'::JSONB,
 150, NULL, FALSE),

('m1000000-0000-0000-0000-000000000010',
 'Friday Live Mini-Show',
 'Der große Abschluss: Präsentiert eure Beats in einer kleinen Friday Live Show. Alle Jugendzentren schauen zu. Punkte, Badges und Zertifikate warten auf euch!',
 10, CURRENT_DATE + INTERVAL '56 days',
 'future_lab', '', 45, 'advanced',
 '["Set von 60 Sekunden vorbereiten", "Intro üben", "Outfit-/Style-Idee entwickeln", "Live-Auftritt beim Friday Lab", "Zertifikat erhalten"]'::JSONB,
 '["Wie hast du dich entwickelt?", "Was nimmst du aus dem Future Lab mit?"]'::JSONB,
 300, 'b1000000-0000-0000-0000-000000000008', FALSE);

-- ============================================================
-- MODULE STEPS for Woche 1 (example full setup)
-- ============================================================
INSERT INTO module_steps (module_id, title, description, step_type, order_index, points) VALUES
  ('m1000000-0000-0000-0000-000000000001', 'Intro-Video ansehen',       'Schau das Willkommens-Video von Tolga.',              'video',  0, 10),
  ('m1000000-0000-0000-0000-000000000001', 'Profil-Alias erstellen',    'Wähle deinen Künstlernamen für die Plattform.',      'task',   1, 10),
  ('m1000000-0000-0000-0000-000000000001', 'Erste Notiz schreiben',     'Schreib auf, warum du hier bist.',                  'note',   2, 10),
  ('m1000000-0000-0000-0000-000000000001', 'Friday Live Lab öffnen',    'Sieh dir die nächste Live-Session an.',             'task',   3, 10),
  ('m1000000-0000-0000-0000-000000000001', 'Willkommens-Challenge',     'Lade ein kurzes Willkommens-Audio hoch.',            'upload', 4, 10),

  ('m1000000-0000-0000-0000-000000000002', 'Kick-Sound üben',          '10 Minuten: Kick-Sound trainieren.',                 'task',   0, 20),
  ('m1000000-0000-0000-0000-000000000002', 'Hi-Hat-Sound üben',        '10 Minuten: Hi-Hat-Sound trainieren.',               'task',   1, 20),
  ('m1000000-0000-0000-0000-000000000002', 'Snare-Sound üben',         '10 Minuten: Snare-Sound trainieren.',                'task',   2, 20),
  ('m1000000-0000-0000-0000-000000000002', 'Beat kombinieren',         'Alle drei Sounds in einem Beat vereinen.',           'task',   3, 20),
  ('m1000000-0000-0000-0000-000000000002', 'Beat aufnehmen',           'Nimm deinen ersten Beat auf und lade ihn hoch.',     'upload', 4, 20);

-- ============================================================
-- LIVE SESSIONS (Friday Live Lab)
-- ============================================================
INSERT INTO live_sessions (title, description, session_date, start_time, end_time, meeting_url, replay_url, theme, homework, module_id, is_published) VALUES

('Kick, Hi-Hat, Snare — unser erster gemeinsamer Beat',
 'In dieser Session lernen wir zusammen die drei Grundsounds des Beatboxings. Tolga zeigt jeden Sound, alle machen gleichzeitig mit!',
 CURRENT_DATE + INTERVAL '5 days',
 '17:00', '18:00',
 'https://meet.google.com/beatbox-future-lab-session-1',
 NULL,
 'Grundsounds',
 'Übe Kick, Hi-Hat und Snare täglich 10 Minuten bis zur nächsten Session. Lade ein kurzes Audio-Update hoch!',
 'm1000000-0000-0000-0000-000000000002',
 TRUE),

('Künstlername, KI-Ideen und kreative Identität',
 'Wir entwickeln unsere Künstler-Identitäten! Tolga zeigt, wie KI bei der Namens- und Stilfindung hilft.',
 CURRENT_DATE + INTERVAL '12 days',
 '17:00', '18:00',
 '',
 NULL,
 'Kreative Identität',
 'Schreib 3 Künstlernamen-Ideen auf und bring sie zur nächsten Session mit!',
 'm1000000-0000-0000-0000-000000000005',
 TRUE),

('Beatbox + 15-Sekunden-Video',
 'Wie erstellt man ein virales 15-Sekunden-Video? Tolga zeigt Konzepte, alle entwickeln ihre eigenen Ideen.',
 CURRENT_DATE + INTERVAL '19 days',
 '17:00', '18:00',
 '',
 NULL,
 'Video-Konzept',
 'Dreh dein erstes 15-Sekunden-Beatbox-Video und reiche es über die Plattform ein!',
 'm1000000-0000-0000-0000-000000000007',
 FALSE),

('Gruppenbeat und Team-Challenge',
 'Teamwork im Beatbox! Alle Jugendzentren präsentieren ihre Gruppenbeats.',
 CURRENT_DATE + INTERVAL '26 days',
 '17:00', '18:00',
 '',
 NULL,
 'Gruppenarbeit',
 'Übt euren Gruppenbeat noch einmal durch. Nächste Woche ist die große Show!',
 'm1000000-0000-0000-0000-000000000008',
 FALSE);

-- ============================================================
-- CHALLENGES (Monats-Challenges)
-- ============================================================
INSERT INTO challenges (title, month, description, instructions, points, starts_at, ends_at, is_active) VALUES

('Dein erster Beat',
 'Januar',
 'Produziere deinen allerersten vollständigen Beat und lade ihn hoch. Kick, Hi-Hat, Snare — alles drin!',
 '1. Übe Kick, Hi-Hat und Snare separat. 2. Kombiniere alle drei zu einem Beat-Pattern. 3. Halte den Beat 30 Sekunden lang durch. 4. Nimm es auf (Handy reicht). 5. Lade dein Video oder Audio über die Plattform hoch. 6. Warte auf Betreuer-Freigabe.',
 100, CURRENT_DATE - INTERVAL '10 days', CURRENT_DATE + INTERVAL '20 days', TRUE),

('Künstlername & Identität',
 'Februar',
 'Finde deinen Künstlernamen und erstelle dein kreatives Profil.',
 '1. Brainstorme 5 Künstlernamen-Ideen. 2. Nutze den KI-Prompt für Inspiration. 3. Entscheide dich für einen Namen. 4. Schreibe eine kurze Künstler-Bio (max. 3 Sätze). 5. Beschreibe deinen Beatbox-Stil.',
 100, CURRENT_DATE + INTERVAL '21 days', CURRENT_DATE + INTERVAL '51 days', FALSE),

('Gruppenbeat',
 'März',
 'Entwickelt als Team einen Gruppenbeat und präsentiert ihn beim Friday Live Lab.',
 '1. Findet eine Gruppe von 2–4 Personen. 2. Verteilt die Sounds (wer macht was?). 3. Übt mindestens 3x zusammen. 4. Nehmt euren Gruppenbeat auf. 5. Ladet ihn auf der Plattform hoch.',
 200, CURRENT_DATE + INTERVAL '52 days', CURRENT_DATE + INTERVAL '82 days', FALSE);

-- ============================================================
-- CREATIVE PATHS
-- ============================================================
INSERT INTO creative_paths (id, title, description, order_index, is_published) VALUES
  ('cp100000-0000-0000-0000-000000000001', 'Vom ersten Sound zum ersten Beat',     'Lerne die Grundsounds und produziere deinen ersten vollständigen Beat.',      1, TRUE),
  ('cp100000-0000-0000-0000-000000000002', 'Vom Beatboxer zum digitalen Künstlerprofil', 'Finde deine kreative Identität und erstelle dein digitales Künstlerprofil.', 2, TRUE),
  ('cp100000-0000-0000-0000-000000000003', 'Vom Jugendzentrum zur Friday-Live-Show',     'Entwickle einen Gruppenbeat und präsentiere ihn beim Friday Live Lab.',        3, TRUE),
  ('cp100000-0000-0000-0000-000000000004', 'KI & Social Media sicher nutzen',           'Lerne KI-Tools kreativ und Social Media sicher einzusetzen.',                  4, TRUE);

INSERT INTO creative_path_steps (path_id, title, description, order_index, required_action, points) VALUES
  -- Path 1
  ('cp100000-0000-0000-0000-000000000001', 'Video ansehen',         'Schau das Einführungsvideo an.',                  0, 'watch_video',   10),
  ('cp100000-0000-0000-0000-000000000001', 'Kick üben',             'Übe den Kick-Sound 10 Minuten.',                  1, 'practice',      10),
  ('cp100000-0000-0000-0000-000000000001', 'Hi-Hat üben',           'Übe den Hi-Hat-Sound 10 Minuten.',                2, 'practice',      10),
  ('cp100000-0000-0000-0000-000000000001', 'Snare üben',            'Übe den Snare-Sound 10 Minuten.',                 3, 'practice',      10),
  ('cp100000-0000-0000-0000-000000000001', 'Beat aufnehmen',        'Nimm deinen ersten Beat auf.',                    4, 'upload',        20),
  ('cp100000-0000-0000-0000-000000000001', 'Notiz schreiben',       'Wie war dein erster Beat?',                       5, 'note',          10),
  ('cp100000-0000-0000-0000-000000000001', 'Schritt abhaken',       'Markiere alle Schritte als erledigt.',            6, 'complete',      10),
  ('cp100000-0000-0000-0000-000000000001', 'Zertifikat freischalten','Erhalte dein "First Beat" Zertifikat.',          7, 'certificate',   20),
  -- Path 2
  ('cp100000-0000-0000-0000-000000000002', 'Künstlernamen finden',  '3 Ideen brainstormen.',                           0, 'brainstorm',    10),
  ('cp100000-0000-0000-0000-000000000002', 'KI-Ideen sammeln',      'Nutze den KI-Prompt.',                            1, 'ai_task',       15),
  ('cp100000-0000-0000-0000-000000000002', 'Bio schreiben',         'Schreibe deine Künstler-Bio (max. 3 Sätze).',    2, 'note',          10),
  ('cp100000-0000-0000-0000-000000000002', 'Stil wählen',           'Beschreibe deinen Beatbox-Stil.',                 3, 'task',          10),
  ('cp100000-0000-0000-0000-000000000002', 'Social-Media-Check',    'Durchlaufe den Sicherheitscheck.',                4, 'social_task',   15),
  ('cp100000-0000-0000-0000-000000000002', 'Profil veröffentlichen','Betreuer-Freigabe beantragen.',                   5, 'submit',        20),
  -- Path 3
  ('cp100000-0000-0000-0000-000000000003', 'Gruppe bilden',         '2–4 Personen zusammenfinden.',                    0, 'task',          10),
  ('cp100000-0000-0000-0000-000000000003', 'Gruppenbeat üben',      '3x zusammen proben.',                             1, 'practice',      15),
  ('cp100000-0000-0000-0000-000000000003', 'Video aufnehmen',       'Gruppenaufnahme erstellen.',                      2, 'upload',        20),
  ('cp100000-0000-0000-0000-000000000003', 'Betreuer-Upload-Check', 'Betreuer prüft den Upload.',                      3, 'approval',       0),
  ('cp100000-0000-0000-0000-000000000003', 'Beitrag einreichen',    'Offiziell zur Challenge einreichen.',             4, 'submit',        15),
  ('cp100000-0000-0000-0000-000000000003', 'Community liken',       'Andere Projekte anschauen und liken.',            5, 'like',          10),
  ('cp100000-0000-0000-0000-000000000003', 'Punkte sammeln',        'Sieh dir dein Ranking an.',                       6, 'view',          10),
  -- Path 4
  ('cp100000-0000-0000-0000-000000000004', 'KI-Prompt lesen',       'Verstehe, wie KI-Prompts funktionieren.',         0, 'read',          10),
  ('cp100000-0000-0000-0000-000000000004', 'Idee generieren',       'Lass dir eine kreative Idee von KI geben.',       1, 'ai_task',       15),
  ('cp100000-0000-0000-0000-000000000004', 'Ideen filtern',         'Sortiere schlechte oder unsichere Ideen aus.',    2, 'task',          10),
  ('cp100000-0000-0000-0000-000000000004', 'Sichere Caption schreiben','Schreibe eine sichere Social-Media-Caption.',  3, 'note',          10),
  ('cp100000-0000-0000-0000-000000000004', 'Datenschutz prüfen',    'Keine privaten Daten sichtbar machen.',           4, 'social_task',   15),
  ('cp100000-0000-0000-0000-000000000004', 'Betreuer-Freigabe',     'Lass deinen Post vom Betreuer prüfen.',           5, 'approval',       0),
  ('cp100000-0000-0000-0000-000000000004', 'Projekt speichern',     'Speichere dein fertiges Projekt.',                6, 'complete',      10);

-- ============================================================
-- AI TASKS
-- ============================================================
INSERT INTO ai_tasks (title, description, prompt_text, safety_notes, module_id, is_published) VALUES

('Künstlername finden',
 'Lass dir von einer KI 5 kreative Beatboxer-Namen vorschlagen, die zu dir passen.',
 'Ich bin ein Beatboxer/eine Beatboxerin. Mein Stil ist: [beschreibe deinen Stil in 2-3 Sätzen]. Meine Hobbys sind: [liste 2-3 Hobbys auf]. Schlage mir 5 kreative Künstlernamen vor, die zu mir passen. Die Namen sollen einzigartig, positiv und jugendfrei sein. Erkläre kurz, was jeder Name bedeutet.',
 'Gib der KI KEINE echten Personendaten: keine echten Namen, keine Schule, keine Adresse, keine Telefonnummer. Nutze nur allgemeine Beschreibungen über deinen Stil und deine Interessen.',
 'm1000000-0000-0000-0000-000000000005',
 TRUE),

('Videoidee entwickeln',
 'Lass dir eine Idee für dein erstes 15-Sekunden-Beatbox-Video geben.',
 'Ich möchte ein 15-Sekunden-Beatbox-Video erstellen. Mein Künstlername ist: [dein Künstlername]. Mein Beatbox-Stil klingt: [beschreibe deinen Stil]. Entwickle 3 kreative Video-Ideen für mich. Jede Idee soll beinhalten: Ort, Ablauf, Mood/Stimmung. Die Ideen sollen kreativ, jugendfrei und umsetzbar sein.',
 'Gib der KI KEINE persönlichen Standortdaten. Nutze allgemeine Ortsbeschreibungen wie "ein Park" oder "ein Raum mit gutem Licht".',
 'm1000000-0000-0000-0000-000000000007',
 TRUE),

('Sichere Caption schreiben',
 'Lerne, wie du eine kreative und sichere Social-Media-Caption erstellst.',
 'Ich möchte eine Caption für mein Beatbox-Video erstellen. Das Video zeigt: [beschreibe das Video ohne Personen-Details]. Schreibe 3 verschiedene Captions in verschiedenen Styles: 1. Energetisch und motivierend. 2. Witzig und locker. 3. Nachdenklich und künstlerisch. Alle Captions sollen keine persönlichen Daten enthalten und jugendfrei sein.',
 'WICHTIG: Füge in die Caption KEINE echten Namen, keine Schule, keine Adresse, keine Stadt und kein Alter ein. Zeig die Caption deinem Betreuer, bevor du sie veröffentlichst.',
 'm1000000-0000-0000-0000-000000000006',
 TRUE),

('Mini-Profil erstellen',
 'Entwickle mit KI-Hilfe eine kreative Künstler-Bio.',
 'Ich bin Beatboxer/Beatboxerin. Mein Künstlername ist: [dein Künstlername]. Mein Stil ist: [beschreibe deinen Stil]. Meine Top-3-Einflüsse sind: [nenne 3 Musiker oder Sounds die dich inspirieren]. Schreibe mir eine Künstler-Bio in 3 Sätzen. Die Bio soll: energetisch klingen, meinen Stil beschreiben und professionell wirken. Keine persönlichen Daten.',
 'Die Bio darf KEINE echten Personendaten enthalten. Kein Alter, keine Schule, keine Stadt. Zeige die Bio deinem Betreuer bevor du sie veröffentlichst.',
 'm1000000-0000-0000-0000-000000000005',
 TRUE),

('7-Tage-Contentplan',
 'Plane mit KI-Hilfe deine Content-Woche.',
 'Ich möchte 7 Tage lang Beatbox-Content erstellen. Mein Künstlername ist: [Künstlername]. Meine Zielgruppe: [beschreibe kurz, für wen du Content machst]. Erstelle mir einen 7-Tage-Contentplan. Für jeden Tag: Inhaltstyp (Video/Audio/Bild), Thema, Zeitaufwand. Der Plan soll realistisch für Jugendliche sein. Alle Inhalte sollen jugendfrei und ohne persönliche Daten sein.',
 'Zeige den Contentplan deinem Betreuer, bevor du anfängst. Veröffentliche KEINE Inhalte ohne Betreuer-Freigabe.',
 NULL,
 TRUE);

-- ============================================================
-- SOCIAL TASKS
-- ============================================================
INSERT INTO social_tasks (title, description, instructions, safety_checklist, module_id, is_published) VALUES

('Social-Media-Sicherheitscheck',
 'Lerne die wichtigsten Regeln für sicheres Social-Media-Verhalten.',
 'In dieser Aufgabe gehst du durch die wichtigsten Sicherheitsregeln für Social Media. Beantworte die Fragen ehrlich und diskutiere mit deinem Betreuer, was du gelernt hast.',
 '["Ich verwende keinen echten Nachnamen im Profil", "Ich gebe keine Adresse oder Schule an", "Ich poste kein Foto, das mein Gesicht zeigt, ohne Betreuer-Freigabe", "Ich verwende keine Telefonnummer im Profil", "Ich akzeptiere keine Freundschaftsanfragen von Unbekannten", "Ich zeige alle Posts meinem Betreuer bevor ich veröffentliche", "Ich melde verdächtige Nachrichten sofort"]'::JSONB,
 'm1000000-0000-0000-0000-000000000006',
 TRUE),

('Sichere Caption für Beatbox-Video',
 'Erstelle eine sichere und kreative Caption für dein Beatbox-Video.',
 '1. Schreibe einen ersten Entwurf deiner Caption. 2. Prüfe alle Sicherheitspunkte in der Checkliste. 3. Zeige die Caption deinem Betreuer. 4. Passe sie nach Feedback an. 5. Erst nach Betreuer-OK veröffentlichen.',
 '["Kein echter Name in der Caption", "Keine Schule oder Adresse erwähnt", "Kein Alter angegeben", "Keine andere Person ohne Erlaubnis erwähnt", "Caption ist positiv und respektvoll", "Keine persönlichen Kontaktdaten"]'::JSONB,
 'm1000000-0000-0000-0000-000000000006',
 TRUE);

-- ============================================================
-- FORUM CATEGORIES
-- ============================================================
INSERT INTO forum_categories (title, description, order_index, is_active) VALUES
  ('Beatbox Hilfe',            'Fragen zu Sounds, Techniken und Übungen.',      1, TRUE),
  ('KI-Ideen',                 'Kreative KI-Prompts und Ergebnisse teilen.',    2, TRUE),
  ('Social Media sicher nutzen','Tipps und Fragen zu sicherem Social-Media.',   3, TRUE),
  ('Monats-Challenges',        'Diskussionen zu den aktuellen Challenges.',      4, TRUE),
  ('Friday Live Fragen',       'Fragen zur nächsten oder letzten Live-Session.',5, TRUE),
  ('Projektfeedback',          'Zeig deine Projekte und hole Feedback.',         6, TRUE);

-- ============================================================
-- FEATURE FLAGS
-- ============================================================
INSERT INTO feature_flags (flag_key, is_enabled, description) VALUES
  ('ranking_enabled',              TRUE,  'Aktiviert das Ranking-System'),
  ('forum_enabled',                TRUE,  'Aktiviert das Forum'),
  ('group_rooms_enabled',          TRUE,  'Aktiviert Gruppenräume'),
  ('cross_org_gallery',            FALSE, 'Galerie über Jugendzentren hinweg sichtbar'),
  ('direct_messages',              FALSE, 'Private Direktnachrichten (noch nicht aktiv)'),
  ('stripe_payments',              FALSE, 'Stripe-Zahlungsintegration (noch nicht aktiv)'),
  ('ai_api_integration',           FALSE, 'Echte KI-API-Anbindung (noch nicht aktiv)'),
  ('push_notifications',           FALSE, 'Push-Benachrichtigungen (noch nicht aktiv)'),
  ('public_profiles',              FALSE, 'Öffentliche Teilnehmer-Profile'),
  ('certificate_pdf_export',       FALSE, 'PDF-Export für Zertifikate (noch nicht aktiv)');

-- ============================================================
-- DEMO ORGANIZATION (for testing)
-- ============================================================
INSERT INTO organizations (
  id, name, slug, city, state, contact_name, contact_email,
  status, plan, subscription_status, trial_started_at, trial_ends_at,
  description, is_public, comments_enabled, likes_enabled, ranking_enabled, community_enabled
) VALUES (
  'org00000-0000-0000-0000-000000000001',
  'Jugendzentrum Musterstadt',
  'jz-musterstadt',
  'Musterstadt',
  'NRW',
  'Max Mustermann',
  'max@jz-musterstadt.de',
  'active',
  'future_lab',
  'trial',
  NOW(),
  NOW() + INTERVAL '2 days',
  'Wir sind das kreativste Jugendzentrum in Musterstadt! Beatbox, KI und digitale Kreativität — hier lernen Jugendliche die Skills der Zukunft.',
  FALSE,
  TRUE, TRUE, TRUE, TRUE
);

-- ============================================================
-- DEMO LIVE GROUP ROOM for demo org
-- ============================================================
INSERT INTO group_rooms (organization_id, title, description, room_type, is_active) VALUES
  ('org00000-0000-0000-0000-000000000001', 'JZ Musterstadt — Gruppenraum', 'Der interne Gruppenraum für alle Teilnehmer des JZ Musterstadt.', 'organization', TRUE);

-- ============================================================
-- ANNOUNCEMENTS
-- ============================================================
INSERT INTO announcements (title, body, target_plan, is_published) VALUES
  ('Willkommen im Beatbox Future Lab! 🎤',
   'Hey! Wir freuen uns, dass du dabei bist. Jeden Freitag gibt es das Friday Live Lab — sei dabei und lerne live mit Tolga. Starte jetzt mit Woche 1 durch!',
   'all', TRUE),
  ('Neue Challenge: Dein erster Beat! 🥁',
   'Die Januar-Challenge ist live! Produziere deinen ersten Beat und lade ihn hoch. Die besten Beats werden beim Friday Live Lab vorgestellt!',
   'future_lab', TRUE);
