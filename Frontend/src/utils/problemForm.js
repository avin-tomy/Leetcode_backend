import { z } from 'zod';
import { LANGUAGES, TOPICS, topicsOf } from './problemMeta';

// Must match USER_CODE_MARKER in the backend (src/utils/codeAssembly.js).
export const USER_CODE_MARKER = '@@USER_CODE@@';

const markerCount = (code) => code.split('\n').filter((line) => line.includes(USER_CODE_MARKER)).length;

// Optional per language; when present it must have exactly one marker line.
const driverBlock = z.object({
  language: z.enum(LANGUAGES),
  code: z.string(),
}).refine((d) => !d.code.trim() || markerCount(d.code) === 1, {
  message: `Must contain exactly one line with ${USER_CODE_MARKER}`,
  path: ['code'],
});

const codeBlock = (key, message) => z.object({
  language: z.enum(LANGUAGES),
  [key]: z.string().trim().min(1, message),
});

export const problemSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  description: z.string().trim().min(1, 'Description is required'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  topics: z.array(z.enum(TOPICS)).min(1, 'Pick at least one topic'),
  visibleTestCases: z.array(z.object({
    input: z.string().min(1, 'Input is required'),
    output: z.string().min(1, 'Output is required'),
    explanation: z.string().optional(), // backend stores '' when omitted
  })).min(1, 'At least one visible test case is required'),
  hiddenTestCases: z.array(z.object({
    input: z.string().min(1, 'Input is required'),
    output: z.string().min(1, 'Output is required'),
  })).min(1, 'At least one hidden test case is required'),
  initialCode: z.array(codeBlock('templateCode', 'Starter code is required')).length(LANGUAGES.length),
  referenceSolution: z.array(codeBlock('completeCode', 'Reference solution is required')).length(LANGUAGES.length),
  driverCode: z.array(driverBlock).length(LANGUAGES.length),
});

export const EMPTY_PROBLEM = {
  title: '',
  description: '',
  difficulty: 'easy',
  topics: [],
  visibleTestCases: [{ input: '', output: '', explanation: '' }],
  hiddenTestCases: [{ input: '', output: '' }],
  initialCode: LANGUAGES.map((language) => ({ language, templateCode: '' })),
  referenceSolution: LANGUAGES.map((language) => ({ language, completeCode: '' })),
  driverCode: LANGUAGES.map((language) => ({ language, code: '' })),
};

const byLanguage = (items, key) => {
  const map = Object.fromEntries((items || []).map((item) => [item.language, item[key] || '']));
  return LANGUAGES.map((language) => ({ language, [key]: map[language] || '' }));
};

// Converts a problem from the API into form values (drops Mongo _ids, fills missing languages).
export const toFormValues = (problem) => ({
  title: problem.title || '',
  description: problem.description || '',
  difficulty: problem.difficulty || 'easy',
  topics: topicsOf(problem),
  visibleTestCases: problem.visibleTestCases?.length
    ? problem.visibleTestCases.map(({ input, output, explanation }) => ({ input, output, explanation: explanation || '' }))
    : EMPTY_PROBLEM.visibleTestCases,
  hiddenTestCases: problem.hiddenTestCases?.length
    ? problem.hiddenTestCases.map(({ input, output }) => ({ input, output }))
    : EMPTY_PROBLEM.hiddenTestCases,
  initialCode: byLanguage(problem.initialCode, 'templateCode'),
  referenceSolution: byLanguage(problem.referenceSolution, 'completeCode'),
  driverCode: byLanguage(problem.driverCode, 'code'),
});

// Empty driver boxes mean "run the user's code as a complete program", so they aren't sent.
export const toPayload = (values) => ({
  ...values,
  driverCode: values.driverCode.filter((d) => d.code.trim()),
});
