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
