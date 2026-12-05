import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Clock, ExternalLink, PlayCircle, X } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { LessonTopic, TrainingLesson } from '../types/cms';
import { toYouTubeEmbedUrl, toYouTubeWatchUrl } from '../utils/youtube';

interface AcademyViewProps {
  lessons: TrainingLesson[];
  t: TranslationDict;
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

export const AcademyView: React.FC<AcademyViewProps> = ({
  lessons,
  t,
  completedIds,
  onToggleComplete,
}) => {
  const [topic, setTopic] = useState<'all' | LessonTopic>('all');
  const [activeLesson, setActiveLesson] = useState<TrainingLesson | null>(null);

  const topicLabels: Record<LessonTopic, string> = {
    marketing: t.academy.topicMarketing,
    product: t.academy.topicProduct,
    sales: t.academy.topicSales,
    psychology: t.academy.topicPsychology,
    leadership: t.academy.topicLeadership,
  };

  const filteredLessons = useMemo(() => {
    if (topic === 'all') return lessons;
    return lessons.filter((l) => l.topic === topic);
  }, [lessons, topic]);

  const completionPct =
    lessons.length > 0 ? Math.round((completedIds.length / lessons.length) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1
              className="font-editorial font-semibold text-[#11221B] leading-tight mb-3"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
            >
              {t.academy.title}
            </h1>
            <p className="text-base text-[#11221B]/75 leading-relaxed">{t.academy.subtitle}</p>
          </div>

          {/* Learning Progress */}
          <div className="bg-[#F1FAEC] border border-[#11221B]/10 rounded-xl px-5 py-4 min-w-[240px]">
            <div className="flex items-center justify-between text-xs text-[#11221B]/70 mb-2">
              <span>{t.academy.progressLabel}</span>
              <span className="font-mono tabular-nums font-semibold text-[#0F4C3A]">
                {completedIds.length}/{lessons.length} ({completionPct}%)
              </span>
            </div>
            <div className="h-2 bg-white rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0F4C3A] transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Topic Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F0] rounded-lg border border-[#11221B]/10 w-fit">
          <button
            type="button"
            onClick={() => setTopic('all')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              topic === 'all' ? 'bg-white text-[#0F4C3A] shadow-sm' : 'text-[#11221B]/70 hover:text-[#11221B]'
            }`}
          >
            {t.academy.allTopics}
          </button>
          {(['marketing', 'product', 'sales', 'psychology', 'leadership'] as LessonTopic[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTopic(key)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                topic === key ? 'bg-white text-[#0F4C3A] shadow-sm' : 'text-[#11221B]/70 hover:text-[#11221B]'
              }`}
            >
              {topicLabels[key]}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson, idx) => {
          const isDone = completedIds.includes(lesson.id);
          return (
            <article
              key={lesson.id}
              className="bg-white border border-[#11221B]/10 rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#11221B]/60 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono tabular-nums text-[#B8862D] font-semibold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#0F4C3A]">{topicLabels[lesson.topic]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {lesson.duration}
                    </span>
                  </div>
                  {isDone && (
                    <span className="inline-flex items-center gap-1 text-[#0F4C3A] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t.academy.completed}
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-semibold text-[#11221B] leading-snug mb-2">
                  {lesson.title}
                </h2>
                <p className="text-sm text-[#11221B]/75 leading-relaxed mb-4">{lesson.summary}</p>
              </div>

              <div className="pt-4 border-t border-[#11221B]/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveLesson(lesson)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>{t.academy.watchLesson}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleComplete(lesson.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    isDone
                      ? 'bg-[#F2F4F0] text-[#0F4C3A] border-[#0F4C3A]/30'
                      : 'bg-white text-[#11221B]/75 border-[#11221B]/15 hover:border-[#0F4C3A]'
                  }`}
                >
                  {isDone ? t.academy.completed : t.academy.markDone}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Lesson Viewer Modal */}
      {activeLesson && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeLesson.title}
        >
          <div className="bg-[#FAFAF7] border border-[#11221B]/15 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#11221B]/65 mb-2">
                  <span className="font-semibold text-[#0F4C3A]">{topicLabels[activeLesson.topic]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeLesson.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.academy.instructorLabel}: {activeLesson.instructor}</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#11221B] leading-snug">
                  {activeLesson.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveLesson(null)}
                className="p-2 rounded-lg text-[#11221B]/70 hover:bg-[#F2F4F0]"
                aria-label={t.catalog.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeLesson.videoUrl ? (
              <div className="space-y-2.5">
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#14281D] border border-[#11221B]/10">
                  <iframe
                    src={toYouTubeEmbedUrl(activeLesson.videoUrl)}
                    title={activeLesson.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="flex justify-end">
                  <a
                    href={toYouTubeWatchUrl(activeLesson.videoUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C3A] hover:underline"
                  >
                    <span>{t.academy.openYoutube}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-[#14281D] text-white flex items-start gap-4">
                <BookOpen className="w-6 h-6 text-[#D4A853] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-white/90 leading-relaxed">{activeLesson.summary}</p>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#0F4C3A]">{t.academy.takeawaysLabel}</h3>
              <ul className="space-y-2.5">
                {activeLesson.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#11221B]/85">
                    <span className="font-mono tabular-nums text-[#B8862D] font-semibold">
                      0{idx + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#11221B]/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onToggleComplete(activeLesson.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {completedIds.includes(activeLesson.id) ? t.academy.completed : t.academy.markDone}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveLesson(null)}
                className="px-4 py-2.5 text-xs font-medium text-[#11221B] bg-[#F2F4F0] hover:bg-[#E5E9E2] rounded-lg"
              >
                {t.catalog.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
