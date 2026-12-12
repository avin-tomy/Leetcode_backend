import { useEffect, useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import { Link, useParams } from 'react-router';
import {
  BookOpen, ChevronDown, ChevronLeft, ChevronUp, CircleCheck, CircleX, Clock, CloudUpload, Code,
  Cpu, FileText, History, Lightbulb, ListChecks, Lock, Play, RotateCcw, Sparkles, Terminal,
} from 'lucide-react';
import axiosClient from '../utils/axios';
import { useTheme } from '../utils/theme';
import {
  FALLBACK_TEMPLATES, LANGUAGES, LANG_EXTENSIONS, LANG_LABELS, SUBMISSION_STATUS, formatMemory, formatRuntime, topicsOf,
} from '../utils/problemMeta';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import UserMenu from '../components/UserMenu';
import FullScreenLoader from '../components/FullScreenLoader';
import EmptyState from '../components/EmptyState';
import CopyButton from '../components/CopyButton';
import SubmissionHistory from '../components/SubmissionHistory';
import ChatAI from '../components/ChatAI';
import Editorial from '../components/Editorial';
import { DifficultyBadge, TopicBadges } from '../components/ProblemMeta';

const LEFT_TABS = [
  { id: 'description', label: 'Description', icon: FileText },
  { id: 'editorial', label: 'Editorial', icon: BookOpen },
  { id: 'solutions', label: 'Solutions', icon: Lightbulb },
  { id: 'submissions', label: 'Submissions', icon: History },
  { id: 'chatai', label: 'AI Tutor', icon: Sparkles },
];

const MIN_LEFT = 25;
const MAX_LEFT = 70;
const DEFAULT_LEFT = 45;

// Monaco themes whose backgrounds match the app's base-100 surface in each mode.
const defineMonacoThemes = (monaco) => {
  monaco.editor.defineTheme('codelab-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [],
    colors: {
      'editor.background': '#1b1b20',
      'editorGutter.background': '#1b1b20',
      'editor.lineHighlightBackground': '#ffffff08',
      'editor.lineHighlightBorder': '#00000000',
      'editorLineNumber.foreground': '#55555f',
      'editorLineNumber.activeForeground': '#a1a1aa',
    },
  });
  monaco.editor.defineTheme('codelab-light', {
    base: 'vs',
    inherit: true,
    rules: [],
    colors: {
      'editor.background': '#ffffff',
      'editor.lineHighlightBackground': '#00000006',
      'editor.lineHighlightBorder': '#00000000',
    },
  });
};

const EDITOR_OPTIONS = {
  fontSize: 14,
  fontFamily: "'JetBrains Mono', ui-monospace, Menlo, monospace",
  fontLigatures: true,
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  automaticLayout: true,
  tabSize: 4,
  wordWrap: 'on',
  padding: { top: 14, bottom: 14 },
  smoothScrolling: true,
  cursorSmoothCaretAnimation: 'on',
  renderLineHighlight: 'all',
  lineNumbersMinChars: 3,
  overviewRulerLanes: 0,
  scrollbar: { verticalScrollbarSize: 8, horizontalScrollbarSize: 8 },
};

// Keying the workspace by problemId gives every problem a fresh component, so code drafts,
// run/submit results and tabs from the previous problem never leak into the next one.
function ProblemPage() {
  const { problemId } = useParams();
  return <ProblemWorkspace key={problemId} problemId={problemId} />;
}

function ProblemWorkspace({ problemId }) {
  const { theme } = useTheme();
  const [problem, setProblem] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [solved, setSolved] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  // User edits per language; a language with no entry shows its template.
  const [drafts, setDrafts] = useState({});
  const [executing, setExecuting] = useState(null); // 'run' | 'submit' | null
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [activeLeftTab, setActiveLeftTab] = useState('description');
  const [consoleTab, setConsoleTab] = useState('testcase');
  const [consoleOpen, setConsoleOpen] = useState(true);
  const [activeCase, setActiveCase] = useState(0);
  const [submissionsVersion, setSubmissionsVersion] = useState(0);
  const [leftWidth, setLeftWidth] = useState(DEFAULT_LEFT);
  const [resizing, setResizing] = useState(false);
  const containerRef = useRef(null);
  const runRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [{ data }, solvedRes] = await Promise.all([
          axiosClient.get(`/userProblem/fetch/${problemId}`),
          axiosClient.get('/userProblem/fetchSolved').catch(() => ({ data: [] })),
        ]);
        if (cancelled) return;
        setProblem(data);
        setSolved(Array.isArray(solvedRes.data) && solvedRes.data.some((p) => p._id === problemId));
      } catch (err) {
        if (cancelled) return;
        console.error('Error fetching problem: ', err);
        const status = err.response?.status;
        setLoadError(
          status === 404 || status === 400
            ? 'This problem does not exist or may have been removed.'
            : err.response?.data?.message || 'Failed to load the problem. Please try again.'
        );
      } finally {
        if (!cancelled) setPageLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [problemId]);

  const templateFor = (language) => problem?.initialCode?.find((obj) => obj.language === language)?.templateCode
    || FALLBACK_TEMPLATES[language]
    || '';
  const code = drafts[selectedLanguage] ?? templateFor(selectedLanguage);
  const hasDraft = Object.prototype.hasOwnProperty.call(drafts, selectedLanguage);

  const handleEditorChange = (value) => {
    setDrafts((prev) => ({ ...prev, [selectedLanguage]: value || '' }));
  };

  const resetCode = () => {
    if (!window.confirm(`Reset your ${LANG_LABELS[selectedLanguage]} code to the starter template?`)) return;
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[selectedLanguage];
      return next;
    });
  };

  // Solutions are only returned once the problem is solved, so refetch after an Accepted.
  const reloadProblem = async () => {
    try {
      const { data } = await axiosClient.get(`/userProblem/fetch/${problemId}`);
      setProblem(data);
    } catch (err) {
      console.error('Error refreshing problem:', err);
    }
  };

  const handleRun = async () => {
    if (executing) return;
    setExecuting('run');
    setRunResult(null);
    setConsoleOpen(true);
    setConsoleTab('testcase');
    try {
      const { data } = await axiosClient.post(`/userSubmission/run/${problemId}`, { code, language: selectedLanguage });
      setRunResult(data);
      const firstFailure = (data.testCases || []).findIndex((tc) => tc.status_id !== 3);
      setActiveCase(firstFailure > -1 ? firstFailure : 0);
    } catch (err) {
      console.error('Error running code:', err);
      setRunResult({
        success: false,
        testCases: [],
        error: err.response?.data?.message || err.response?.data?.error || 'Something went wrong while running your code.',
      });
    } finally {
      setExecuting(null);
    }
  };

  const handleSubmitCode = async () => {
    if (executing) return;
    setExecuting('submit');
    setSubmitResult(null);
    setConsoleOpen(true);
    setConsoleTab('result');
    try {
      const { data } = await axiosClient.post(`/userSubmission/submit/${problemId}`, { code, language: selectedLanguage });
      setSubmitResult(data);
      if (data.accepted && !solved) {
        setSolved(true);
        reloadProblem();
      }
    } catch (err) {
      console.error('Error submitting code:', err);
      setSubmitResult({ accepted: false, error: err.response?.data?.message || 'Something went wrong while submitting your code.' });
    } finally {
      setExecuting(null);
      setSubmissionsVersion((v) => v + 1);
    }
  };

  // Monaco keybindings are registered once at mount, so they call through a ref to the latest handler.
  useEffect(() => {
    runRef.current = handleRun;
  });

  const handleEditorMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => runRef.current?.());
    // Web fonts may load after Monaco measures glyphs; remeasure so the cursor lines up.
    document.fonts?.ready.then(() => monaco.editor.remeasureFonts());
  };

  const onResizeStart = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setResizing(true);
  };
  const onResizeMove = (e) => {
    if (!resizing || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const percent = ((e.clientX - rect.left) / rect.width) * 100;
    setLeftWidth(Math.min(MAX_LEFT, Math.max(MIN_LEFT, percent)));
  };
  const onResizeEnd = () => setResizing(false);

  const openConsoleTab = (tab) => {
    setConsoleTab(tab);
    setConsoleOpen(true);
  };

  if (pageLoading) return <FullScreenLoader />;

  if (loadError || !problem) {
    return (
      <div className="grid min-h-dvh place-items-center bg-base-200 p-4">
        <EmptyState
          icon={CircleX}
          title="Problem unavailable"
          text={loadError || 'This problem could not be loaded.'}
          action={<Link to="/" className="btn btn-primary btn-sm">Back to problems</Link>}
        />
      </div>
    );
  }

  // Every supported language is offered; ones without starter code get FALLBACK_TEMPLATES.
  const availableLanguages = LANGUAGES;
  const examples = problem.visibleTestCases || [];
  const panelClass = 'flex min-h-0 flex-col overflow-hidden rounded-box border border-base-300 bg-base-100';
  const tabClass = (active) =>
    `btn btn-ghost btn-xs h-7 gap-1.5 font-medium ${active ? 'bg-base-200 text-base-content' : 'text-base-content/60'}`;

  return (
    <div className="flex h-dvh flex-col bg-base-200">
      {/* Top bar */}
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-base-300 bg-base-100 px-3">
        <Logo compact />
        <Link to="/" className="btn btn-ghost btn-sm gap-1 px-2 text-base-content/70">
          <ChevronLeft size={16} /> <span className="hidden sm:inline">Problems</span>
        </Link>
        <div className="flex flex-1 justify-center gap-2">
          <button
            type="button"
            className="btn btn-sm border-base-300 bg-base-200 hover:bg-base-300"
            onClick={handleRun}
            disabled={Boolean(executing)}
            title="Run example cases (Ctrl/⌘ + Enter)"
          >
            {executing === 'run' ? <span className="loading loading-spinner loading-xs" /> : <Play size={14} />}
            Run
          </button>
          <button type="button" className="btn btn-sm btn-success" onClick={handleSubmitCode} disabled={Boolean(executing)}>
            {executing === 'submit' ? <span className="loading loading-spinner loading-xs" /> : <CloudUpload size={14} />}
            Submit
          </button>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <UserMenu />
        </div>
      </header>

      {/* Workspace */}
      <div
        ref={containerRef}
        className={`flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-2 lg:flex-row lg:gap-0 lg:overflow-hidden ${resizing ? 'cursor-col-resize select-none' : ''}`}
        style={{ '--left-w': `${leftWidth}%` }}
      >
        {/* Left: problem info */}
        <section className={`${panelClass} h-[75vh] shrink-0 lg:h-auto lg:w-(--left-w)`}>
          <nav className="scrollbar-thin flex h-10 shrink-0 items-center gap-0.5 overflow-x-auto border-b border-base-300 px-1.5" role="tablist">
            {LEFT_TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeLeftTab === id}
                className={tabClass(activeLeftTab === id)}
                onClick={() => setActiveLeftTab(id)}
              >
                <Icon size={14} className={id === 'chatai' ? 'text-primary' : ''} />
                {label}
              </button>
            ))}
          </nav>

          {activeLeftTab === 'chatai' ? (
            <div className="min-h-0 flex-1">
              <ChatAI problemId={problemId} code={code} language={selectedLanguage} />
            </div>
          ) : (
            <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto">
              {activeLeftTab === 'description' && (
                <article className="space-y-6 p-5">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight">{problem.title}</h1>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <DifficultyBadge difficulty={problem.difficulty} />
                      <TopicBadges topics={topicsOf(problem)} />
                      {solved && (
                        <span className="badge badge-success badge-soft badge-sm gap-1">
                          <CircleCheck size={12} /> Solved
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="whitespace-pre-wrap leading-relaxed text-base-content/85">{problem.description}</div>
                  {examples.map((example, index) => (
                    <div key={index}>
                      <h3 className="mb-2 text-sm font-semibold">Example {index + 1}</h3>
                      <div className="space-y-1.5 rounded-field border-l-2 border-primary/50 bg-base-200 px-4 py-3 font-mono text-sm">
                        <div><span className="text-base-content/50">Input: </span><span className="whitespace-pre-wrap">{example.input}</span></div>
                        <div><span className="text-base-content/50">Output: </span><span className="whitespace-pre-wrap">{example.output}</span></div>
                        {example.explanation && (
                          <div className="font-sans"><span className="text-base-content/50">Explanation: </span>{example.explanation}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </article>
              )}

              {activeLeftTab === 'editorial' && (
                <div className="p-5">
                  <Editorial secureUrl={problem.secureUrl} thumbnailUrl={problem.thumbnailUrl} duration={problem.duration} />
                </div>
              )}

              {activeLeftTab === 'solutions' && (
                <div className="space-y-4 p-5">
                  {problem.referenceSolution?.length > 0 ? (
                    problem.referenceSolution.map((solution) => (
                      <div key={solution.language} className="overflow-hidden rounded-box border border-base-300">
                        <div className="flex items-center justify-between border-b border-base-300 bg-base-200/60 px-4 py-2">
                          <span className="text-sm font-semibold">{LANG_LABELS[solution.language] || solution.language}</span>
                          <CopyButton text={solution.completeCode} />
                        </div>
                        <pre className="scrollbar-thin overflow-x-auto p-4 font-mono text-[13px] leading-relaxed"><code>{solution.completeCode}</code></pre>
                      </div>
                    ))
                  ) : (
                    <EmptyState icon={Lock} title="Solutions are locked" text="Solve this problem to unlock the reference solutions." />
                  )}
                </div>
              )}

              {activeLeftTab === 'submissions' && (
                <div className="p-4">
                  <SubmissionHistory problemId={problemId} refreshKey={submissionsVersion} />
                </div>
              )}
            </div>
          )}
        </section>

        {/* Drag handle (desktop only) */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize panels"
          title="Drag to resize, double-click to reset"
          className="group hidden w-2 shrink-0 cursor-col-resize items-center justify-center lg:flex"
          onPointerDown={onResizeStart}
          onPointerMove={onResizeMove}
          onPointerUp={onResizeEnd}
          onPointerCancel={onResizeEnd}
          onDoubleClick={() => setLeftWidth(DEFAULT_LEFT)}
        >
          <div className={`h-10 w-1 rounded-full transition-colors ${resizing ? 'bg-primary' : 'bg-base-300 group-hover:bg-primary/60'}`} />
        </div>

        {/* Right: editor + console */}
        <section className="flex shrink-0 flex-col gap-2 lg:min-h-0 lg:flex-1 lg:shrink">
          <div className={`${panelClass} h-[70vh] lg:h-auto lg:flex-1`}>
            <div className="flex h-10 shrink-0 items-center gap-2 border-b border-base-300 px-2">
              <span className="flex items-center gap-1.5 px-1 text-xs font-medium">
                <Code size={14} className="text-success" /> Code
              </span>
              <select
                className="select select-xs w-auto border-base-300 bg-base-200 font-medium"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                aria-label="Language"
              >
                {availableLanguages.map((lang) => <option key={lang} value={lang}>{LANG_LABELS[lang]}</option>)}
              </select>
              <button
                type="button"
                className="btn btn-ghost btn-xs ml-auto gap-1 text-base-content/60"
                onClick={resetCode}
                disabled={!hasDraft}
                title="Reset to starter code"
              >
                <RotateCcw size={13} /> <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <Editor
                height="100%"
                // One Monaco model per problem + language. Sharing a single model meant the new
                // language's code was briefly checked by the old language's validator (e.g. Python
                // flagged as broken JavaScript) and those stale error squiggles stuck around.
                // Separate models also give each language its own undo history.
                path={`${problemId}/solution.${LANG_EXTENSIONS[selectedLanguage]}`}
                language={selectedLanguage}
                value={code}
                onChange={handleEditorChange}
                beforeMount={defineMonacoThemes}
                onMount={handleEditorMount}
                theme={theme === 'dark' ? 'codelab-dark' : 'codelab-light'}
                loading={<span className="loading loading-spinner text-primary" />}
                options={EDITOR_OPTIONS}
              />
            </div>
          </div>

          <div className={`${panelClass} shrink-0`}>
            <div className="flex h-10 shrink-0 items-center gap-0.5 border-b border-base-300 px-1.5">
              <button type="button" className={tabClass(consoleTab === 'testcase')} onClick={() => openConsoleTab('testcase')}>
                <Terminal size={14} className="text-success" /> Testcase
              </button>
              <button type="button" className={tabClass(consoleTab === 'result')} onClick={() => openConsoleTab('result')}>
                <ListChecks size={14} className="text-success" /> Submission
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-xs btn-square ml-auto"
                onClick={() => setConsoleOpen((open) => !open)}
                aria-label={consoleOpen ? 'Collapse console' : 'Expand console'}
              >
                {consoleOpen ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
              </button>
            </div>
            {consoleOpen && (
              <div className="scrollbar-thin h-64 overflow-y-auto p-4">
                {consoleTab === 'testcase' ? (
                  <TestcasePanel
                    cases={examples}
                    runResult={runResult}
                    running={executing === 'run'}
                    activeCase={activeCase}
                    onSelectCase={setActiveCase}
                  />
                ) : (
                  <SubmissionPanel result={submitResult} submitting={executing === 'submit'} />
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function Pending({ text }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 text-sm text-base-content/60">
      <span className="loading loading-spinner text-primary" />
      {text}
    </div>
  );
}

function IOBlock({ label, value, tone }) {
  const empty = value === '' || value === null || value === undefined;
  return (
    <div>
      <div className="mb-1.5 text-xs font-medium text-base-content/55">{label}</div>
      <pre className={`whitespace-pre-wrap break-words rounded-field bg-base-200 px-3 py-2 font-mono text-[13px] ${tone === 'error' ? 'text-error' : ''}`}>
        {empty ? <span className="text-base-content/35">(empty)</span> : value}
      </pre>
    </div>
  );
}

function TestcasePanel({ cases, runResult, running, activeCase, onSelectCase }) {
  if (running) return <Pending text="Running your code against the example cases…" />;

  const results = runResult?.testCases || [];
  if (runResult && results.length === 0) {
    return (
      <div role="alert" className="alert alert-error alert-soft items-start text-sm">
        <CircleX size={18} className="mt-0.5 shrink-0" />
        <span className="whitespace-pre-wrap">{runResult.error}</span>
      </div>
    );
  }
  if (cases.length === 0) return <p className="text-sm text-base-content/60">This problem has no example cases.</p>;

  const index = Math.min(activeCase, cases.length - 1);
  const result = results[index];
  const firstFailure = results.find((r) => r.status_id !== 3);

  return (
    <div className="space-y-4">
      {runResult && (
        <div className="flex flex-wrap items-baseline gap-x-3">
          <h3 className={`text-lg font-semibold ${runResult.success ? 'text-success' : 'text-error'}`}>
            {runResult.success ? 'Accepted' : firstFailure?.status || 'Wrong Answer'}
          </h3>
          {runResult.success && <span className="text-xs text-base-content/55">Runtime: {formatRuntime(runResult.runtime)}</span>}
        </div>
      )}
      <div className="flex flex-wrap gap-1.5">
        {cases.map((_, i) => {
          const r = results[i];
          return (
            <button
              key={i}
              type="button"
              className={`btn btn-xs gap-1.5 ${i === index ? 'bg-base-300' : 'btn-ghost'}`}
              onClick={() => onSelectCase(i)}
            >
              {r && <span className={`status ${r.status_id === 3 ? 'status-success' : 'status-error'}`} />}
              Case {i + 1}
            </button>
          );
        })}
      </div>
      <IOBlock label="Input" value={cases[index].input} />
      {result && <IOBlock label="Output" value={result.stdout} tone={result.status_id === 3 ? undefined : 'error'} />}
      <IOBlock label="Expected" value={cases[index].output} />
      {result?.compile_output && <IOBlock label="Compiler output" value={result.compile_output} tone="error" />}
      {result?.stderr && <IOBlock label="Error" value={result.stderr} tone="error" />}
      {!runResult && (
        <p className="text-xs text-base-content/45">
          Press <kbd className="kbd kbd-xs">Ctrl</kbd> / <kbd className="kbd kbd-xs">⌘</kbd> + <kbd className="kbd kbd-xs">Enter</kbd> or click Run to test your code.
        </p>
      )}
    </div>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-field border border-base-300 bg-base-200/50 p-3">
      <div className="flex items-center gap-1.5 text-xs text-base-content/55"><Icon size={13} /> {label}</div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}

function SubmissionPanel({ result, submitting }) {
  if (submitting) return <Pending text="Judging your solution against the hidden test cases…" />;
  if (!result) {
    return <EmptyState icon={CloudUpload} title="No submission yet" text="Submit your code to run it against every hidden test case." className="py-6" />;
  }

  const meta = result.accepted
    ? SUBMISSION_STATUS.accepted
    : SUBMISSION_STATUS[result.status] || { label: 'Submission failed', tone: 'text-error' };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className={`text-xl font-semibold ${meta.tone}`}>{meta.label}</h3>
        {result.totalTestCases !== undefined && (
          <span className="text-sm text-base-content/60">
            {result.passedTestCases ?? 0} / {result.totalTestCases} test cases passed
          </span>
        )}
      </div>
      {result.accepted ? (
        <div className="grid max-w-md grid-cols-2 gap-3">
          <Stat icon={Clock} label="Runtime" value={formatRuntime(result.runtime)} />
          <Stat icon={Cpu} label="Memory" value={formatMemory(result.memory)} />
        </div>
      ) : (
        result.error && result.error !== 'No error' && (
          <pre className="whitespace-pre-wrap break-words rounded-field bg-error/10 px-3 py-2 font-mono text-[13px] text-error">{result.error}</pre>
        )
      )}
    </div>
  );
}

export default ProblemPage;
