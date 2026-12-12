import { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { useParams, NavLink } from 'react-router';
import axiosClient from '../utils/axios';
import SubmissionHistory from "../components/SubmissionHistory";
import ChatAI from '../components/ChatAI';
import Editorial from '../components/Editorial';

const LANG_LABELS = { cpp: 'C++', java: 'Java', javascript: 'JavaScript' };

// Keying the workspace by problemId gives every problem a fresh component, so code drafts,
// run/submit results and tabs from the previous problem never leak into the next one.
function ProblemPage() {
  const { problemId } = useParams();
  return <ProblemWorkspace key={problemId} problemId={problemId} />;
}

function ProblemWorkspace({ problemId }) {
  const [problem, setProblem] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  // User edits per language; a language with no entry shows its template.
  const [drafts, setDrafts] = useState({});
  const [executing, setExecuting] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [activeLeftTab, setActiveLeftTab] = useState('description');
  const [activeRightTab, setActiveRightTab] = useState('code');
  const editorRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const fetchProblem = async () => {
      try {
        const response = await axiosClient.get(`/userProblem/fetch/${problemId}`);
        if (cancelled) return;
        setProblem(response.data);
        // Pick a sensible default language from available templates
        const langs = (response.data?.initialCode || []).map((c) => c.language);
        if (langs.length > 0 && !langs.includes('javascript')) {
          setSelectedLanguage(langs[0]);
        }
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
    fetchProblem();
    return () => { cancelled = true; };
  }, [problemId]);

  const templateFor = (language) => problem?.initialCode?.find((obj) => obj.language === language)?.templateCode
    || '// No template code found for this language';
  const code = drafts[selectedLanguage] ?? templateFor(selectedLanguage);

  const handleEditorChange = (value) => {
    setDrafts((prev) => ({ ...prev, [selectedLanguage]: value || '' }));
  };

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
  };

  const handleRun = async () => {
    setExecuting(true);
    setRunResult(null);
    try {
      const response = await axiosClient.post(`/userSubmission/run/${problemId}`, {
        code,
        language: selectedLanguage,
      });
      setRunResult(response.data);
      setActiveRightTab('testcase');
    } catch (err) {
      console.error('Error running code:', err);
      setRunResult({
        success: false,
        testCases: [],
        error: err.response?.data?.message || err.response?.data?.error || 'Something went wrong while running your code.',
      });
      setActiveRightTab('testcase');
    } finally {
      setExecuting(false);
    }
  };

  const handleSubmitCode = async () => {
    setExecuting(true);
    setSubmitResult(null);
    try {
      const response = await axiosClient.post(`/userSubmission/submit/${problemId}`, {
        code,
        language: selectedLanguage,
      });
      setSubmitResult(response.data);
      setActiveRightTab('result');
    } catch (err) {
      console.error('Error submitting code:', err);
      setSubmitResult({
        accepted: false,
        error: err.response?.data?.message || 'Something went wrong while submitting your code.',
      });
      setActiveRightTab('result');
    } finally {
      setExecuting(false);
    }
  };

  const getLanguageForMonaco = (lang) => {
    switch (lang) {
      case 'javascript': return 'javascript';
      case 'java': return 'java';
      case 'cpp': return 'cpp';
      default: return 'plaintext';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-500';
      case 'medium': return 'text-yellow-500';
      case 'hard': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const availableLanguages = (problem?.initialCode?.length
    ? problem.initialCode.map((c) => c.language)
    : ['cpp', 'javascript']
  ).filter((l) => ['cpp', 'java', 'javascript'].includes(l));

  if (pageLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (loadError || !problem) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-screen bg-base-200 p-4 text-center">
        <h1 className="text-2xl font-bold">Problem unavailable</h1>
        <p className="text-base-content/70">{loadError || 'This problem could not be loaded.'}</p>
        <NavLink to="/" className="btn btn-primary">Back to problems</NavLink>
      </div>
    );
  }

  return (
    <div className="h-screen flex bg-base-100">
      {/* Left Panel */}
      <div className="w-1/2 flex flex-col border-r border-base-300">
        <div className="tabs tabs-bordered bg-base-200 px-4">
          {['description', 'editorial', 'solutions', 'submissions', 'chatai'].map((tab) => (
            <button
              key={tab}
              className={`tab ${activeLeftTab === tab ? 'tab-active' : ''}`}
              onClick={() => setActiveLeftTab(tab)}
            >
              {tab === 'chatai' ? 'ChatAI' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {problem && (
            <>
              {activeLeftTab === 'description' && (
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <h1 className="text-2xl font-bold">{problem.title}</h1>
                    <div className={`badge badge-outline ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty?.charAt(0).toUpperCase() + problem.difficulty?.slice(1)}
                    </div>
                    <div className="badge badge-primary">{problem.topic}</div>
                  </div>

                  <div className="prose max-w-none">
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {problem.description}
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-lg font-semibold mb-4">Examples:</h3>
                    <div className="space-y-4">
                      {(problem.visibleTestCases || []).map((example, index) => (
                        <div key={index} className="bg-base-200 p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Example {index + 1}:</h4>
                          <div className="space-y-2 text-sm font-mono">
                            <div><strong>Input:</strong> {example.input}</div>
                            <div><strong>Output:</strong> {example.output}</div>
                            {example.explanation && <div><strong>Explanation:</strong> {example.explanation}</div>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeLeftTab === 'editorial' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Editorial</h2>
                  <div className="text-sm leading-relaxed">
                    <Editorial secureUrl={problem.secureUrl} thumbnailUrl={problem.thumbnailUrl} duration={problem.duration} />
                  </div>
                </div>
              )}

              {activeLeftTab === 'solutions' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Solutions</h2>
                  <div className="space-y-6">
                    {problem.referenceSolution?.length > 0 ? (
                      problem.referenceSolution.map((solution, index) => (
                        <div key={index} className="border border-base-300 rounded-lg">
                          <div className="bg-base-200 px-4 py-2 rounded-t-lg">
                            <h3 className="font-semibold">{problem?.title} - {LANG_LABELS[solution?.language] || solution?.language}</h3>
                          </div>
                          <div className="p-4">
                            <pre className="bg-base-300 p-4 rounded text-sm overflow-x-auto">
                              <code>{solution?.completeCode}</code>
                            </pre>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500">Solutions will be available after you solve the problem.</p>
                    )}
                  </div>
                </div>
              )}

              {activeLeftTab === 'submissions' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">My Submissions</h2>
                  <div className="text-gray-500">
                    <SubmissionHistory problemId={problemId} />
                  </div>
                </div>
              )}

              {activeLeftTab === 'chatai' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Chat with AI</h2>
                  <div className="text-sm leading-relaxed">
                    <ChatAI problemId={problemId} code={code} language={selectedLanguage} />
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-1/2 flex flex-col">
        <div className="tabs tabs-bordered bg-base-200 px-4">
          {['code', 'testcase', 'result'].map((tab) => (
            <button
              key={tab}
              className={`tab ${activeRightTab === tab ? 'tab-active' : ''}`}
              onClick={() => setActiveRightTab(tab)}
            >
              {tab === 'testcase' ? 'Testcase' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex-1 flex flex-col">
          {activeRightTab === 'code' && (
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-center p-4 border-b border-base-300">
                <div className="flex gap-2">
                  {availableLanguages.map((lang) => (
                    <button
                      key={lang}
                      className={`btn btn-sm ${selectedLanguage === lang ? 'btn-primary' : 'btn-ghost'}`}
                      onClick={() => handleLanguageChange(lang)}
                    >
                      {LANG_LABELS[lang] || lang}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1">
                <Editor
                  height="100%"
                  language={getLanguageForMonaco(selectedLanguage)}
                  value={code}
                  onChange={handleEditorChange}
                  onMount={handleEditorDidMount}
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                    insertSpaces: true,
                    wordWrap: 'on',
                    lineNumbers: 'on',
                    glyphMargin: false,
                    folding: true,
                    lineDecorationsWidth: 10,
                    lineNumbersMinChars: 3,
                    renderLineHighlight: 'line',
                    selectOnLineNumbers: true,
                    roundedSelection: false,
                    readOnly: false,
                    cursorStyle: 'line',
                    mouseWheelZoom: true,
                  }}
                />
              </div>

              <div className="p-4 border-t border-base-300 flex justify-between">
                <div className="flex gap-2">
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setActiveRightTab('testcase')}
                  >
                    Console
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    className={`btn btn-outline btn-sm ${executing ? 'loading' : ''}`}
                    onClick={handleRun}
                    disabled={executing}
                  >
                    Run
                  </button>
                  <button
                    className={`btn btn-primary btn-sm ${executing ? 'loading' : ''}`}
                    onClick={handleSubmitCode}
                    disabled={executing}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeRightTab === 'testcase' && (
            <div className="flex-1 p-4 overflow-y-auto">
              <h3 className="font-semibold mb-4">Test Results</h3>
              {runResult ? (
                <div className={`alert ${runResult.success ? 'alert-success' : 'alert-error'} mb-4`}>
                  <div className="w-full">
                    {runResult.success ? (
                      <div>
                        <h4 className="font-bold">✅ All visible test cases passed!</h4>
                        <p className="text-sm mt-2">Runtime: {runResult.runtime} sec</p>
                        <p className="text-sm">Memory: {runResult.memory} KB</p>
                      </div>
                    ) : (
                      <div>
                        <h4 className="font-bold">❌ {runResult.testCases?.length ? 'Some test cases failed' : 'Error'}</h4>
                        {runResult.error && <p className="text-sm mt-2">{runResult.error}</p>}
                      </div>
                    )}
                    {runResult.testCases?.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {runResult.testCases.map((tc, i) => (
                          <div key={i} className="bg-base-100 p-3 rounded text-xs">
                            <div className="font-mono">
                              <div><strong>Input:</strong> {tc.stdin}</div>
                              <div><strong>Expected:</strong> {tc.expected_output}</div>
                              <div><strong>Output:</strong> {tc.stdout}</div>
                              <div className={tc.status_id === 3 ? 'text-green-600' : 'text-red-600'}>
                                {tc.status_id === 3 ? '✓ Passed' : `✗ ${tc.status || 'Failed'}`}
                              </div>
                              {tc.compile_output && <div className="text-red-500 mt-1"><strong>Compile:</strong> {tc.compile_output}</div>}
                              {tc.stderr && <div className="text-red-500 mt-1"><strong>Error:</strong> {tc.stderr}</div>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-gray-500">Click "Run" to test your code with the example test cases.</div>
              )}
            </div>
          )}

          {activeRightTab === 'result' && (
            <div className="flex-1 p-4 overflow-y-auto">
              <h3 className="font-semibold mb-4">Submission Result</h3>
              {submitResult ? (
                <div className={`alert ${submitResult.accepted ? 'alert-success' : 'alert-error'}`}>
                  <div>
                    {submitResult.accepted ? (
                      <div>
                        <h4 className="font-bold text-lg">🎉 Accepted</h4>
                        <div className="mt-4 space-y-2">
                          <p>Test Cases Passed: {submitResult.passedTestCases}/{submitResult.totalTestCases}</p>
                          <p>Runtime: {submitResult.runtime} sec</p>
                          <p>Memory: {submitResult.memory} KB</p>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <h4 className="font-bold text-lg">❌ {submitResult.error || 'Submission failed'}</h4>
                        <div className="mt-4 space-y-2">
                          <p>Test Cases Passed: {submitResult.passedTestCases ?? 0}/{submitResult.totalTestCases ?? 0}</p>
                          {submitResult.runtime !== undefined && <p>Runtime: {submitResult.runtime} sec</p>}
                          {submitResult.memory !== undefined && <p>Memory: {submitResult.memory} KB</p>}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-gray-500">Click "Submit" to evaluate your solution against all test cases.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProblemPage;
