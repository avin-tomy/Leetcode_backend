import { useState } from 'react';
import { Link } from 'react-router';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleX, Plus, Trash2 } from 'lucide-react';
import { USER_CODE_MARKER, problemSchema, toPayload } from '../utils/problemForm';
import { DIFFICULTIES, DIFFICULTY_LABEL, LANGUAGES, LANG_LABELS, TOPICS, TOPIC_LABEL } from '../utils/problemMeta';

function Section({ title, description, action, children }) {
  return (
    <section className="rounded-box border border-base-300 bg-base-100">
      <div className="flex items-start justify-between gap-4 border-b border-base-300 px-6 py-4">
        <div>
          <h2 className="font-semibold">{title}</h2>
          {description && <p className="mt-0.5 text-sm text-base-content/60">{description}</p>}
        </div>
        {action}
      </div>
      <div className="space-y-4 p-6">{children}</div>
    </section>
  );
}

// Click to add or remove a topic. Click order is kept: the first topic picked is the main one.
function TopicPicker({ value, onChange }) {
  const toggle = (topic) => onChange(value.includes(topic) ? value.filter((t) => t !== topic) : [...value, topic]);
  return (
    <div className="flex flex-wrap gap-1.5">
      {TOPICS.map((topic) => {
        const index = value.indexOf(topic);
        const tone = index === 0 ? 'btn-primary' : index > 0 ? 'btn-primary btn-soft' : 'btn-ghost border-base-300 font-normal';
        return (
          <button key={topic} type="button" aria-pressed={index >= 0} onClick={() => toggle(topic)} className={`btn btn-xs rounded-full ${tone}`}>
            {TOPIC_LABEL[topic]}
            {index === 0 && <span className="text-[10px] uppercase tracking-wide opacity-80">main</span>}
          </button>
        );
      })}
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="space-y-1.5">
      <span className="block text-sm font-medium">{label}</span>
      {children}
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
}

const mono = 'textarea w-full font-mono text-[13px] leading-relaxed';

// Shared by "Create problem" and "Update problem". onSubmit may throw; its message is shown inline.
function ProblemForm({ defaultValues, onSubmit, submitLabel, submittingLabel }) {
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(problemSchema),
    defaultValues,
  });
  const visible = useFieldArray({ control, name: 'visibleTestCases' });
  const hidden = useFieldArray({ control, name: 'hiddenTestCases' });
  const [activeLang, setActiveLang] = useState(LANGUAGES[0]);
  const [serverError, setServerError] = useState(null);

  const submit = async (data) => {
    setServerError(null);
    try {
      await onSubmit(toPayload(data));
    } catch (err) {
      setServerError(err.response?.data?.message || err.message || 'Something went wrong');
    }
  };

  const langHasError = (i) => Boolean(errors.initialCode?.[i] || errors.referenceSolution?.[i] || errors.driverCode?.[i]);
  const errorCls = (err) => (err ? 'textarea-error' : '');

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-6" noValidate>
      <Section title="Basics" description="The title, statement and tags users see.">
        <Field label="Title" error={errors.title?.message}>
          <input className={`input w-full ${errors.title ? 'input-error' : ''}`} placeholder="e.g. Two Sum" {...register('title')} />
        </Field>
        <Field label="Description" error={errors.description?.message}>
          <textarea className={`textarea min-h-40 w-full leading-relaxed ${errorCls(errors.description)}`} placeholder="Describe the problem, input format and constraints." {...register('description')} />
        </Field>
        <Field label="Difficulty">
          <select className="select w-full sm:w-64" {...register('difficulty')}>
            {DIFFICULTIES.map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}
          </select>
        </Field>
        <Field label="Topics" error={errors.topics?.message}>
          <p className="text-xs text-base-content/55">Pick every topic that applies. The first one you pick is the main topic and is shown first.</p>
          <Controller
            control={control}
            name="topics"
            render={({ field }) => <TopicPicker value={field.value || []} onChange={field.onChange} />}
          />
        </Field>
      </Section>

      <Section
        title="Example test cases"
        description="Shown on the problem page and used by Run."
        action={
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => visible.append({ input: '', output: '', explanation: '' })}>
            <Plus size={15} /> Add case
          </button>
        }
      >
        {visible.fields.map((field, i) => (
          <div key={field.id} className="space-y-3 rounded-box border border-base-300 bg-base-200/40 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Case {i + 1}</span>
              <button type="button" className="btn btn-ghost btn-xs text-error" disabled={visible.fields.length === 1} onClick={() => visible.remove(i)}>
                <Trash2 size={13} /> Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Input" error={errors.visibleTestCases?.[i]?.input?.message}>
                <textarea rows={2} className={`${mono} ${errorCls(errors.visibleTestCases?.[i]?.input)}`} {...register(`visibleTestCases.${i}.input`)} />
              </Field>
              <Field label="Expected output" error={errors.visibleTestCases?.[i]?.output?.message}>
                <textarea rows={2} className={`${mono} ${errorCls(errors.visibleTestCases?.[i]?.output)}`} {...register(`visibleTestCases.${i}.output`)} />
              </Field>
            </div>
            <Field label="Explanation (optional)">
              <textarea rows={2} className="textarea w-full text-sm" {...register(`visibleTestCases.${i}.explanation`)} />
            </Field>
          </div>
        ))}
      </Section>

      <Section
        title="Hidden test cases"
        description="Used to judge submissions. Never shown to users."
        action={
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => hidden.append({ input: '', output: '' })}>
            <Plus size={15} /> Add case
          </button>
        }
      >
        {hidden.fields.map((field, i) => (
          <div key={field.id} className="space-y-3 rounded-box border border-base-300 bg-base-200/40 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Hidden case {i + 1}</span>
              <button type="button" className="btn btn-ghost btn-xs text-error" disabled={hidden.fields.length === 1} onClick={() => hidden.remove(i)}>
                <Trash2 size={13} /> Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Input" error={errors.hiddenTestCases?.[i]?.input?.message}>
                <textarea rows={2} className={`${mono} ${errorCls(errors.hiddenTestCases?.[i]?.input)}`} {...register(`hiddenTestCases.${i}.input`)} />
              </Field>
              <Field label="Expected output" error={errors.hiddenTestCases?.[i]?.output?.message}>
                <textarea rows={2} className={`${mono} ${errorCls(errors.hiddenTestCases?.[i]?.output)}`} {...register(`hiddenTestCases.${i}.output`)} />
              </Field>
            </div>
          </div>
        ))}
      </Section>

      <Section title="Code" description="What users see in the editor, a reference solution that must pass every test case, and optional hidden driver code.">
        <div role="tablist" className="tabs tabs-box w-fit">
          {LANGUAGES.map((lang, i) => (
            <button
              key={lang}
              type="button"
              role="tab"
              aria-selected={activeLang === lang}
              className={`tab gap-2 ${activeLang === lang ? 'tab-active' : ''}`}
              onClick={() => setActiveLang(lang)}
            >
              {LANG_LABELS[lang]}
              {langHasError(i) && <span className="status status-error" aria-label="has errors" />}
            </button>
          ))}
        </div>
        {/* All languages stay mounted (just hidden) so every field keeps its value and validation. */}
        {LANGUAGES.map((lang, i) => (
          <div key={lang} className={activeLang === lang ? 'space-y-3' : 'hidden'}>
            {lang === 'java' && (
              <p className="text-xs text-base-content/55">
                With a driver, users write a non-public <code className="font-mono">class Solution</code>; without one, their code must be a
                complete program with <code className="font-mono">public class Main</code>.
              </p>
            )}
            <div className="grid gap-4 lg:grid-cols-2">
              <Field label="Starter code (shown to users)" error={errors.initialCode?.[i]?.templateCode?.message}>
                <textarea rows={14} spellCheck={false} className={`${mono} ${errorCls(errors.initialCode?.[i])}`} {...register(`initialCode.${i}.templateCode`)} />
              </Field>
              <Field label="Reference solution" error={errors.referenceSolution?.[i]?.completeCode?.message}>
                <textarea rows={14} spellCheck={false} className={`${mono} ${errorCls(errors.referenceSolution?.[i])}`} {...register(`referenceSolution.${i}.completeCode`)} />
              </Field>
            </div>
            <Field label="Hidden driver code (optional)" error={errors.driverCode?.[i]?.code?.message}>
              <p className="text-xs text-base-content/55">
                Imports, helper classes and a main that read the input, call the user&apos;s code and print the answer. Users never see it.
                Put <code className="font-mono text-primary">{USER_CODE_MARKER}</code> on its own line (e.g. in a comment) where the user&apos;s code
                and the reference solution should be inserted. Leave empty to run them as complete programs.
              </p>
              <textarea rows={12} spellCheck={false} className={`${mono} ${errorCls(errors.driverCode?.[i])}`} {...register(`driverCode.${i}.code`)} />
            </Field>
          </div>
        ))}
      </Section>

      {serverError && (
        <div role="alert" className="alert alert-error alert-soft">
          <CircleX size={18} /><span className="whitespace-pre-wrap">{serverError}</span>
        </div>
      )}

      <div className="sticky bottom-0 z-10 -mx-4 flex items-center justify-end gap-3 border-t border-base-300 bg-base-200/90 px-4 py-4 backdrop-blur">
        <p className="mr-auto hidden text-xs text-base-content/55 sm:block">
          Reference solutions are run against every test case before saving. This can take up to ~30 seconds.
        </p>
        <Link to="/admin" className="btn btn-ghost">Cancel</Link>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting && <span className="loading loading-spinner loading-sm" />}
          {isSubmitting ? submittingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ProblemForm;
