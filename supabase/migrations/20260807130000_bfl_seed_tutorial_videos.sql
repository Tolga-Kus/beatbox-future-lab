-- Attach real German-language beatbox tutorial videos to the workshop
-- modules and the legacy course/lesson content. Sources are existing
-- public YouTube tutorials (mainly "Einfach Beatbox lernen" by The
-- Razzzones, plus a handful of matching beginner tutorials), picked to
-- match each module/lesson's actual topic. Left null where no fitting
-- German tutorial exists (mic technique, recording/upload, final
-- challenge, content/AI lab) rather than attaching a mismatched video.

-- ============================================================
-- 10-module workshop curriculum (bfl_courses.video_url, embedded)
-- ============================================================

update public.bfl_courses set video_url = 'https://www.youtube.com/embed/cU6bCLBHWBE'
where slug = 'stimme-als-instrument';

update public.bfl_courses set video_url = 'https://www.youtube.com/embed/h7EguvqhiHc'
where slug = 'bass-hihat-snare';

update public.bfl_courses set video_url = 'https://www.youtube.com/embed/kpm8xFykoI8'
where slug = 'rhythmus-und-timing';

update public.bfl_courses set video_url = 'https://www.youtube.com/embed/pwlhAaVVkEE'
where slug = 'erste-patterns';

update public.bfl_courses set video_url = 'https://www.youtube.com/embed/fXkQtzLox-A'
where slug = 'call-and-response';

update public.bfl_courses set video_url = 'https://www.youtube.com/embed/F8WuS5mUhs8'
where slug = 'freestyle-aufbau';

update public.bfl_courses set video_url = 'https://www.youtube.com/embed/6UvN3bPEMzY'
where slug = 'gruppenperformance';

-- ============================================================
-- Legacy 4-course lesson list (bfl_lessons.video_url, opens in new tab)
-- ============================================================

update public.bfl_lessons l
set video_url = v.video_url
from (
  values
    ('beatbox-basics', 'Was ist Beatbox?', 'https://www.youtube.com/watch?v=cU6bCLBHWBE'),
    ('beatbox-basics', 'Kick, Hi-Hat & Snare', 'https://www.youtube.com/watch?v=h7EguvqhiHc'),
    ('beatbox-basics', 'Erste Mini-Routine', 'https://www.youtube.com/watch?v=pwlhAaVVkEE'),
    ('rhythmus-timing', 'Groove verstehen', 'https://www.youtube.com/watch?v=kpm8xFykoI8'),
    ('rhythmus-timing', 'Call & Response', 'https://www.youtube.com/watch?v=fXkQtzLox-A'),
    ('voice-control', 'Stimme kontrollieren', 'https://www.youtube.com/watch?v=RY87uAvKkdc'),
    ('voice-control', 'Performance-Mut', 'https://www.youtube.com/watch?v=F8WuS5mUhs8')
) as v(course_slug, lesson_title, video_url)
join public.bfl_courses c on c.slug = v.course_slug
where l.course_id = c.id
  and l.title = v.lesson_title;
