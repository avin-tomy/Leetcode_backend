import { Bot, CircleCheck, Code, Film } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const FEATURES = [
  { icon: Code, text: 'Write and run code in C++, Java, Python and JavaScript' },
  { icon: Bot, text: 'Get unstuck with an AI tutor that knows the problem' },
  { icon: Film, text: 'Learn the approach from video editorials' },
];

// Decorative editor card; purely visual, hidden from screen readers.
function CodePreview() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-box border border-base-300 bg-base-100/80 shadow-2xl shadow-black/20 backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-base-300 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-error/70" />
        <span className="size-2.5 rounded-full bg-warning/70" />
        <span className="size-2.5 rounded-full bg-success/70" />
        <span className="ml-3 font-mono text-xs text-base-content/50">two-sum.js</span>
      </div>
      <pre className="overflow-hidden px-4 py-3 font-mono text-[12.5px] leading-6">
        <code>
          <span className="text-primary">function</span> <span className="text-secondary">twoSum</span>(nums, target) {'{\n'}
          {'  '}<span className="text-primary">const</span> seen = <span className="text-primary">new</span> <span className="text-secondary">Map</span>();{'\n'}
          {'  '}<span className="text-primary">for</span> (<span className="text-primary">let</span> i = <span className="text-accent">0</span>; i {'<'} nums.length; i++) {'{\n'}
          {'    '}<span className="text-primary">const</span> need = target - nums[i];{'\n'}
          {'    '}<span className="text-primary">if</span> (seen.<span className="text-secondary">has</span>(need)) <span className="text-primary">return</span> [seen.<span className="text-secondary">get</span>(need), i];{'\n'}
          {'    '}seen.<span className="text-secondary">set</span>(nums[i], i);{'\n'}
          {'  }\n}'}
        </code>
      </pre>
      <div className="flex items-center gap-2 border-t border-base-300 px-4 py-2.5 text-sm">
        <CircleCheck size={16} className="text-success" />
        <span className="font-semibold text-success">Accepted</span>
        <span className="text-base-content/50">· all test cases passed</span>
      </div>
    </div>
  );
}

function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <div className="relative grid min-h-dvh bg-base-100 lg:grid-cols-2">
      <ThemeToggle className="absolute right-4 top-4 z-10" />

      <aside className="relative hidden flex-col justify-between gap-14 overflow-hidden border-r border-base-300 bg-base-200 p-12 lg:flex">
        <div className="bg-grid absolute inset-0 mask-radial-from-20% mask-radial-to-75%" />
        <div className="absolute -left-32 -top-32 size-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 size-96 rounded-full bg-secondary/15 blur-3xl" />

        <div className="relative"><Logo size="lg" /></div>

        <div className="relative max-w-md space-y-8">
          <h1 className="text-balance text-3xl font-extrabold leading-snug tracking-tight">
            Sharpen your <span className="whitespace-nowrap">problem-solving,</span>{' '}
            <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">one problem at a time.</span>
          </h1>
          <CodePreview />
          <ul className="space-y-3">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-base-content/75">
                <span className="grid size-8 place-items-center rounded-lg bg-base-100 text-primary ring-1 ring-base-300">
                  <Icon size={16} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-base-content/40">© {new Date().getFullYear()} CodeLab</p>
      </aside>

      <main className="flex items-center justify-center px-6 py-16 sm:px-12">
        <div className="w-full max-w-sm">
          <div className="mb-12 lg:hidden"><Logo size="lg" /></div>
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          {subtitle && <p className="mt-1.5 text-sm text-base-content/60">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <p className="mt-8 text-center text-sm text-base-content/60">{footer}</p>}
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
