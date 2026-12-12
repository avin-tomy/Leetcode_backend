// Seed the problem set in scripts/problems/ into MongoDB.
//
//   npm run problems:check            Run every reference solution against every test case locally
//                                     (needs g++/clang++, javac, python3 and node). No database needed.
//   npm run problems:seed -- --dry-run Show what would be created/updated, without writing.
//   npm run problems:seed             Create problems that don't exist yet (matched by title).
//   npm run problems:seed -- --update Also overwrite existing problems with the same title.
//   ... --only two-sum                Limit to problem folders whose name matches this regular expression.
//   ... --judge0                      Also verify reference solutions on Judge0 before writing
//                                     (uses your JUDGE0_API_KEY quota: languages × test cases submissions).
//
// Problems are owned by SEED_ADMIN_EMAIL if set, otherwise by the oldest admin account.
// Each problem folder holds problem.json plus, for every supported language:
//   starter.*   what users see in the editor (e.g. an empty `class Solution`)
//   solution.*  the reference solution, written the same way as user code
//   driver.*    optional hidden wrapper (imports, helper classes, main) containing a
//               @@USER_CODE@@ line where user code is inserted. Without it the code runs as-is.
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const fs = require('fs');
const os = require('os');
const { spawn } = require('child_process');
const { SUPPORTED_LANGUAGES } = require('../src/config/languages');
const { assembleSource, validateDrivers } = require('../src/utils/codeAssembly');

const PROBLEMS_DIR = path.join(__dirname, 'problems');
const EXTENSIONS = { cpp: 'cpp', java: 'java', python: 'py', javascript: 'js' };

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => {
    const i = args.indexOf(`--${name}`);
    return i >= 0 ? args[i + 1] : undefined;
};

// ---------------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------------
const loadProblems = () => {
    const only = option('only');
    return fs.readdirSync(PROBLEMS_DIR, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && (!only || new RegExp(only).test(entry.name)))
        .map((entry) => entry.name)
        .sort()
        .map((slug) => {
            const dir = path.join(PROBLEMS_DIR, slug);
            const meta = JSON.parse(fs.readFileSync(path.join(dir, 'problem.json'), 'utf8'));
            const fileFor = (kind, language) => path.join(dir, `${kind}.${EXTENSIONS[language]}`);
            const read = (kind, language) => {
                if (!fs.existsSync(fileFor(kind, language))) throw new Error(`${slug}: missing ${kind}.${EXTENSIONS[language]}`);
                return fs.readFileSync(fileFor(kind, language), 'utf8');
            };
            return {
                slug,
                payload: {
                    title: meta.title,
                    order: meta.order,
                    difficulty: meta.difficulty,
                    topics: meta.topics,
                    description: meta.description,
                    visibleTestCases: meta.visibleTestCases,
                    hiddenTestCases: meta.hiddenTestCases,
                    initialCode: SUPPORTED_LANGUAGES.map((language) => ({ language, templateCode: read('starter', language) })),
                    referenceSolution: SUPPORTED_LANGUAGES.map((language) => ({ language, completeCode: read('solution', language) })),
                    driverCode: SUPPORTED_LANGUAGES
                        .filter((language) => fs.existsSync(fileFor('driver', language)))
                        .map((language) => ({ language, code: read('driver', language) })),
                },
            };
        });
};

// ---------------------------------------------------------------------------
// Local verification (--check)
// ---------------------------------------------------------------------------
// Judge0 runs GCC 9 / OpenJDK 13 / Python 3.8 / Node 12, so compile in matching modes where possible.
const RUNNERS = {
    cpp: { file: 'main.cpp', compile: [process.env.CXX || 'g++', ['-std=c++14', '-O2', '-o', 'main', 'main.cpp']], run: ['./main', []] },
    java: { file: 'Main.java', compile: ['javac', ['--release', '13', '-Xlint:-options', 'Main.java']], run: ['java', ['-Xss64m', 'Main']] },
    python: { file: 'main.py', run: ['python3', ['main.py']] },
    javascript: { file: 'main.js', run: ['node', ['main.js']] },
};

// Same leniency as Judge0: ignore trailing whitespace on lines and at the end.
const normalize = (text) => String(text).replace(/\r/g, '').split('\n').map((line) => line.trimEnd()).join('\n').trim();

// Async process runner so many compilations/test runs can happen in parallel.
const run = (cmd, cmdArgs, { cwd, input = '', timeout = 0 } = {}) => new Promise((resolve) => {
    const child = spawn(cmd, cmdArgs, { cwd });
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    const timer = timeout ? setTimeout(() => { timedOut = true; child.kill('SIGKILL'); }, timeout) : null;
    child.stdout.on('data', (d) => { stdout += d; });
    child.stderr.on('data', (d) => { stderr += d; });
    child.on('error', (error) => { clearTimeout(timer); resolve({ status: null, error, stdout, stderr }); });
    child.on('close', (status, signal) => { clearTimeout(timer); resolve({ status, signal: timedOut ? 'timeout' : signal, stdout, stderr }); });
    child.stdin.on('error', () => {});
    child.stdin.end(input);
});

const prepare = async (language, source) => {
    const runner = RUNNERS[language];
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), `codelab-${language}-`));
    fs.writeFileSync(path.join(dir, runner.file), source);
    if (runner.compile) {
        const [cmd, cmdArgs] = runner.compile;
        const result = await run(cmd, cmdArgs, { cwd: dir });
        if (result.error) throw new Error(`could not run ${cmd}: ${result.error.message}`);
        if (result.status !== 0) return { dir, compileError: (result.stderr || result.stdout).trim() };
    }
    return { dir };
};

const execute = (language, dir, input) => {
    const [cmd, cmdArgs] = RUNNERS[language].run;
    return run(cmd, cmdArgs, { cwd: dir, input, timeout: 10000 });
};

// Checks one problem in one language; returns a list of failure messages.
const checkLanguage = async (payload, language) => {
    const messages = [];
    const tests = [...payload.visibleTestCases, ...payload.hiddenTestCases];

    // Reference solution must pass every test.
    const solution = payload.referenceSolution.find((s) => s.language === language).completeCode;
    const built = await prepare(language, assembleSource(payload.driverCode, language, solution).source);
    if (built.compileError) {
        messages.push(`solution does not compile:\n${built.compileError}`);
    } else {
        for (let i = 0; i < tests.length; i++) {
            const result = await execute(language, built.dir, tests[i].input);
            if (result.status !== 0) {
                messages.push(`test ${i + 1} crashed (${result.signal || `exit ${result.status}`}): ${(result.stderr || '').trim().split('\n').pop()}`);
            } else if (normalize(result.stdout) !== normalize(tests[i].output)) {
                messages.push(`test ${i + 1}: expected ${JSON.stringify(normalize(tests[i].output))}, got ${JSON.stringify(normalize(result.stdout))}`);
            }
        }
    }
    fs.rmSync(built.dir, { recursive: true, force: true });

    // Starter must compile and run cleanly (its answer is expected to be wrong).
    const starter = payload.initialCode.find((s) => s.language === language).templateCode;
    const starterBuilt = await prepare(language, assembleSource(payload.driverCode, language, starter).source);
    if (starterBuilt.compileError) {
        messages.push(`starter does not compile:\n${starterBuilt.compileError}`);
    } else {
        const result = await execute(language, starterBuilt.dir, payload.visibleTestCases[0].input);
        if (result.status !== 0) messages.push(`starter crashed: ${(result.stderr || '').trim().split('\n').pop()}`);
    }
    fs.rmSync(starterBuilt.dir, { recursive: true, force: true });
    return messages;
};

const checkLocally = async (problems) => {
    // One task per (problem, language), run on a pool sized to the machine.
    const tasks = [];
    for (const problem of problems) for (const language of SUPPORTED_LANGUAGES) tasks.push({ problem, language });
    const results = new Map();
    let next = 0;
    const worker = async () => {
        while (next < tasks.length) {
            const task = tasks[next++];
            results.set(task, await checkLanguage(task.problem.payload, task.language));
        }
    };
    await Promise.all(Array.from({ length: Math.max(2, os.cpus().length) }, worker));

    let failures = 0;
    for (const problem of problems) {
        const line = [];
        for (const language of SUPPORTED_LANGUAGES) {
            const messages = results.get(tasks.find((t) => t.problem === problem && t.language === language));
            line.push(`${language} ${messages.length ? 'FAIL' : 'ok'}`);
            for (const message of messages) {
                failures++;
                console.log(`    ✗ ${problem.slug} [${language}] ${message}`);
            }
        }
        const testCount = problem.payload.visibleTestCases.length + problem.payload.hiddenTestCases.length;
        console.log(`${problem.slug.padEnd(52)} ${String(testCount).padStart(2)} tests | ${line.join(' | ')}`);
    }
    return failures;
};

// ---------------------------------------------------------------------------
// Judge0 verification (--judge0), same check the admin "Create problem" endpoint runs
// ---------------------------------------------------------------------------
const verifyOnJudge0 = async ({ payload }) => {
    const { getLanguageId, runBatch } = require('../src/utils/userProblemUtils');
    const submissions = [];
    for (const { language, completeCode } of payload.referenceSolution) {
        const { source } = assembleSource(payload.driverCode, language, completeCode);
        for (const test of [...payload.visibleTestCases, ...payload.hiddenTestCases]) {
            submissions.push({ language_id: getLanguageId(language), source_code: source, stdin: test.input, expected_output: test.output });
        }
    }
    const results = await runBatch(submissions);
    return results.every((r) => r.status_id === 3);
};

// ---------------------------------------------------------------------------
// Database seeding
// ---------------------------------------------------------------------------
const seed = async (problems) => {
    const mongoose = require('mongoose');
    const Problem = require('../src/models/problem');
    const User = require('../src/models/user');
    const dryRun = flag('dry-run');
    const update = flag('update');

    if (!process.env.DB_CONNECTION_STRING) throw new Error('DB_CONNECTION_STRING is not configured');
    await mongoose.connect(process.env.DB_CONNECTION_STRING);
    const summary = { created: 0, updated: 0, skipped: 0, failed: 0 };
    try {
        const adminQuery = process.env.SEED_ADMIN_EMAIL
            ? User.findOne({ emailId: process.env.SEED_ADMIN_EMAIL.toLowerCase(), userType: 'admin' })
            : User.findOne({ userType: 'admin' }).sort({ createdAt: 1 });
        const admin = await adminQuery;
        if (!admin) throw new Error('No admin account found. Create one first with: npm run create-admin -- you@example.com');
        console.log(`${dryRun ? '[dry run] ' : ''}Seeding ${problems.length} problems as ${admin.emailId}\n`);

        for (const problem of problems) {
            const { title } = problem.payload;
            const existing = await Problem.findOne({ $or: [{ title }, { tittle: title }] }).select('_id');
            const action = existing ? (update ? 'update' : 'skip') : 'create';
            if (action === 'skip') {
                summary.skipped++;
                console.log(`  skip    ${title} (already exists; use --update to overwrite)`);
                continue;
            }
            if (dryRun) {
                summary[action === 'create' ? 'created' : 'updated']++;
                console.log(`  ${action.padEnd(7)} ${title}`);
                continue;
            }
            if (flag('judge0') && !(await verifyOnJudge0(problem))) {
                summary.failed++;
                console.log(`  FAILED  ${title} (reference solution rejected by Judge0)`);
                continue;
            }
            if (existing) {
                await Problem.findByIdAndUpdate(existing._id, { ...problem.payload, tittle: title }, { runValidators: true });
                summary.updated++;
            } else {
                await Problem.create({ ...problem.payload, problemCreator: admin._id });
                summary.created++;
            }
            console.log(`  ${(existing ? 'updated' : 'created').padEnd(7)} ${title}`);
        }
    } finally {
        await mongoose.disconnect();
    }

    const verb = dryRun ? 'would be ' : '';
    console.log(`\n${summary.created} ${verb}created, ${summary.updated} ${verb}updated, ${summary.skipped} skipped${summary.failed ? `, ${summary.failed} failed` : ''}.`);
    if (!dryRun && (summary.created || summary.updated)) {
        console.log('The problem list is cached for up to 2 minutes (individual problems for 5), so changes may take a moment to appear.');
    }
    return summary.failed;
};

const main = async () => {
    const problems = loadProblems();
    if (problems.length === 0) throw new Error('No problems matched.');
    for (const { slug, payload } of problems) {
        for (const field of ['title', 'difficulty', 'topics', 'description']) {
            if (!payload[field]) throw new Error(`${slug}: problem.json is missing "${field}"`);
        }
        if (!payload.visibleTestCases?.length || !payload.hiddenTestCases?.length) {
            throw new Error(`${slug}: needs at least one visible and one hidden test case`);
        }
        const driverError = validateDrivers(payload.driverCode);
        if (driverError) throw new Error(`${slug}: ${driverError}`);
    }

    if (flag('check')) {
        const failures = await checkLocally(problems);
        console.log(failures ? `\n${failures} problem(s) found.` : `\nAll ${problems.length} problems passed in ${SUPPORTED_LANGUAGES.length} languages.`);
        process.exitCode = failures ? 1 : 0;
        return;
    }
    process.exitCode = (await seed(problems)) ? 1 : 0;
};

main().catch((err) => {
    console.error('seedProblems failed:', err.message);
    process.exit(1);
});
