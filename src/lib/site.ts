import apps from '../data/apps.json';
import pairs from '../data/pairs.json';
import templates from '../data/templates.json';
import trials from '../data/trials.json';

export const repo = 'https://github.com/bennysc/desk-bench';
export const webRepo = 'https://github.com/bennysc/deskbench-web';
export const blog = 'https://contextbandit.com';
/** The posts about DeskBench. */
export const posts = `${blog}/series/deskbench/`;

export type Template = (typeof templates)[number];
export type Kind = 'pass' | 'fail' | 'gave up' | 'out of time';

export const kinds: { key: Kind | 'not run'; name: string; about: string }[] = [
  { key: 'pass', name: 'Pass', about: 'the finished work is right.' },
  { key: 'fail', name: 'Fail', about: 'the finished work is wrong.' },
  { key: 'gave up', name: 'Gave up', about: 'the model said it was done and had changed nothing.' },
  { key: 'out of time', name: 'Out of time', about: 'the run hit the limit of actions or minutes, or the longest answer the maker of the model allows.' },
  { key: 'not run', name: 'Not run', about: 'we have not tried this yet.' },
];
export const kindName = Object.fromEntries(kinds.map(({ key, name }) => [key, name])) as Record<string, string>;

const names: { id: string; name: string; how: 'agent' | 'loop' }[] = [
  { id: 'cc-opus', name: 'Opus 5.6', how: 'agent' },
  { id: 'cc-sonnet', name: 'Sonnet 5.6', how: 'agent' },
  { id: 'cc-sonnet-max', name: 'Sonnet 5.6, maximum effort', how: 'agent' },
  { id: 'agy-helium', name: 'Gemini Helium', how: 'agent' },
  { id: 'agy-neon', name: 'Gemini 4 Neon', how: 'agent' },
  { id: 'deepseek-flash', name: 'DeepSeek V4.1 Flash', how: 'loop' },
];

export { apps, pairs, templates };
export const templateOf = (task: string) => task.replace(/-\d+$/, '');
export const taskIds = templates.flatMap((t) => t.tasks.map(({ id }) => id));

// Every task is scored in one setup. Runs in another one are only told about in the text.
const scored = trials.filter((t) => t.scored);
export const runCount = scored.length;
export const models = names.filter(({ id }) => scored.some((t) => t.model === id));

/** How the runs of one model on one task or template ended, passes first. */
export function marks(model: string, name: string): Kind[] {
  const runs = scored.filter((t) => t.model === model && (t.task === name || templateOf(t.task) === name));
  return kinds.flatMap(({ key }) => runs.filter((r) => r.outcome === key).map(() => key as Kind));
}
export const passes = (list: Kind[]) => list.filter((m) => m === 'pass').length;

const mean = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length;

/** A model's overall score: the share of runs that pass, taken for each task and then averaged, so every task weighs the same. */
export const scores = models.map((model) => {
  const tasks = taskIds.map((id) => scored.filter((t) => t.model === model.id && t.task === id)).filter((runs) => runs.length > 0);
  return {
    ...model,
    tasks: tasks.length,
    runs: tasks.flat().length,
    score: mean(tasks.map((runs) => mean(runs.map((r) => (r.outcome === 'pass' ? 100 : 0))))),
    minutes: mean(tasks.map((runs) => mean(runs.map((r) => r.minutes)))),
    actions: mean(tasks.map((runs) => mean(runs.map((r) => r.steps)))),
  };
});

/** Tasks that Sonnet passes in fewer than half of its runs. */
export const hardTasks = taskIds.filter((id) => passes(marks('cc-sonnet', id)) * 2 < marks('cc-sonnet', id).length);
/** How many of a template's two tasks are that hard. */
export const hardOf = (name: string) => hardTasks.filter((id) => templateOf(id) === name).length;
export const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
/** "Opus 5.6 passes, DeepSeek V4.1 Flash runs out of time." */
export function versus(name: string): string {
  const verb: Record<string, string> = { pass: 'passes', fail: 'fails', 'gave up': 'gives up', 'out of time': 'runs out of time' };
  const pair = (pairs as Record<string, { model: string; outcome: string }[]>)[name] ?? [];
  return `${pair.map(({ model, outcome }) => `${model} ${verb[outcome]}`).join(', ')}.`;
}
