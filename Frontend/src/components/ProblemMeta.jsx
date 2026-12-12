import { DIFFICULTY_LABEL, DIFFICULTY_TEXT, TOPIC_LABEL } from '../utils/problemMeta';

const DIFFICULTY_BADGE = { easy: 'badge-success', medium: 'badge-warning', hard: 'badge-error' };

export function DifficultyBadge({ difficulty }) {
  const key = (difficulty || '').toLowerCase();
  return (
    <span className={`badge badge-soft badge-sm font-medium ${DIFFICULTY_BADGE[key] || 'badge-neutral'}`}>
      {DIFFICULTY_LABEL[key] || difficulty}
    </span>
  );
}

export function DifficultyText({ difficulty }) {
  const key = (difficulty || '').toLowerCase();
  return <span className={`text-sm font-medium ${DIFFICULTY_TEXT[key] || ''}`}>{DIFFICULTY_LABEL[key] || difficulty}</span>;
}

export function TopicBadge({ topic }) {
  return <span className="badge badge-ghost badge-sm whitespace-nowrap">{TOPIC_LABEL[topic] || topic}</span>;
}

// Main topic first; with `max`, the rest collapse into a "+N" badge whose tooltip lists them.
export function TopicBadges({ topics = [], max = Infinity }) {
  const shown = topics.slice(0, max);
  const hidden = topics.slice(max);
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      {shown.map((t) => <TopicBadge key={t} topic={t} />)}
      {hidden.length > 0 && (
        <span className="badge badge-ghost badge-sm" title={hidden.map((t) => TOPIC_LABEL[t] || t).join(', ')}>
          +{hidden.length}
        </span>
      )}
    </span>
  );
}
