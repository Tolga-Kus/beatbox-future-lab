-- Seed lessons for Beatbox Future Lab learning paths

insert into public.bfl_lessons (
  course_id,
  title,
  description,
  video_url,
  video_provider,
  duration_minutes,
  lesson_type,
  is_published,
  sort_order
)
select
  c.id,
  lesson.title,
  lesson.description,
  lesson.video_url,
  'youtube',
  lesson.duration_minutes,
  lesson.lesson_type,
  true,
  lesson.sort_order
from public.bfl_courses c
join (
  values
    ('beatbox-basics', 'Was ist Beatbox?', 'Ein kurzer Einstieg: Stimme als Instrument, Rhythmusgefühl und erste Sounds.', null, 8, 'video', 1),
    ('beatbox-basics', 'Kick, Hi-Hat & Snare', 'Die drei Grundsounds, mit denen Jugendliche sofort eigene Patterns bauen können.', null, 12, 'video', 2),
    ('beatbox-basics', 'Erste Mini-Routine', 'Eine einfache Routine zum Nachmachen und Hochladen als erste Challenge.', null, 15, 'challenge', 3),

    ('rhythmus-timing', 'Groove verstehen', 'Timing, Wiederholung und kleine Rhythmusübungen für Gruppen.', null, 10, 'video', 1),
    ('rhythmus-timing', 'Call & Response', 'Eine Person gibt vor, die Gruppe antwortet: perfekt für Jugendzentren.', null, 14, 'challenge', 2),

    ('voice-control', 'Stimme kontrollieren', 'Atem, Lautstärke, Ausdruck und Mut zur eigenen Stimme.', null, 11, 'video', 1),
    ('voice-control', 'Performance-Mut', 'Wie Jugendliche lernen, sich zu zeigen, ohne sich bloßgestellt zu fühlen.', null, 13, 'video', 2),

    ('content-ki-lab', 'Ideen für Clips entwickeln', 'Aus Beatbox entstehen Videoideen, Storytelling und kleine Content-Formate.', null, 12, 'video', 1),
    ('content-ki-lab', 'KI als Kreativwerkzeug', 'Wie KI bei Ideen, Texten und Storyboards helfen kann — bewusst und kreativ.', null, 15, 'video', 2),
    ('content-ki-lab', 'Upload Challenge', 'Jugendliche erstellen ein kurzes Ergebnis und laden es im Future Lab hoch.', null, 20, 'challenge', 3)
) as lesson(course_slug, title, description, video_url, duration_minutes, lesson_type, sort_order)
on c.slug = lesson.course_slug
where not exists (
  select 1
  from public.bfl_lessons existing
  where existing.course_id = c.id
    and existing.title = lesson.title
);
