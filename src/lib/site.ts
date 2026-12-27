import templates from '../data/templates.json';
import trials from '../data/trials.json';

export const repo = 'https://github.com/bennysc/desk-bench';
export const blog = 'https://contextbandit.com';
export const webRepo = 'https://github.com/bennysc/deskbench-web';

export type Template = (typeof templates)[number];
export type Trial = (typeof trials)[number];
export type Kind = 'solved' | 'wrong' | 'gave';

export const kinds: { key: Kind; name: string }[] = [
  { key: 'solved', name: 'Solved' },
  { key: 'wrong', name: 'Wrong, or out of turns' },
  { key: 'gave', name: 'Gave up, nothing changed' },
];
const kindOf: Record<string, Kind> = {
  solved: 'solved',
  'wrong result': 'wrong',
  'ran out of turns': 'wrong',
  'gave up': 'gave',
};

const names: Record<string, string> = {
  'cc-opus': 'Opus 5.6',
  'cc-sonnet': 'Sonnet 5.6',
  'cc-sonnet-max': 'Sonnet 5.6, maximum effort',
  'agy-neon': 'Gemini 4 Neon',
  'deepseek-flash': 'DeepSeek V4.1 Flash',
};

export { templates, trials };
export const templateOf = (task: string) => task.replace(/-\d+$/, '');

// The two QGIS templates belong to the setup without formulas and scripts, so runs with them on are not counted here.
const shown = trials.filter((t) => !(['masts', 'estate'].includes(templateOf(t.task)) && t.setup === 'standard'));
// The others hit a limit before the model was done. They are shown, but not counted.
const counted = shown.filter((t) => t.outcome !== 'did not finish');

/** Every model that has at least one counted trial, in a fixed order. */
export const models = Object.entries(names)
  .map(([id, name]) => ({ id, name }))
  .filter(({ id }) => counted.some((t) => t.model === id));

/** The marks of one model on one task or template, solved ones first. */
export function marks(model: string, name: string): Kind[] {
  const runs = counted.filter((t) => t.model === model && (t.task === name || templateOf(t.task) === name));
  return kinds.flatMap(({ key }) => runs.filter((r) => kindOf[r.outcome] === key).map(() => key));
}

/** How many runs of a model on a task or template hit a limit before the model was done. */
export const late = (model: string, name: string) =>
  shown.filter((t) => t.model === model && t.outcome === 'did not finish' && (t.task === name || templateOf(t.task) === name)).length;

export const solved = (list: Kind[]) => list.filter((m) => m === 'solved').length;
/** Tasks that Sonnet solved in fewer than half of its trials. */
export const hardTasks = templates
  .flatMap((t) => t.tasks.map(({ id }) => id))
  .filter((id) => solved(marks('cc-sonnet', id)) * 2 < marks('cc-sonnet', id).length);
/** How many of a template's two tasks are that hard. */
export const hardOf = (name: string) => hardTasks.filter((id) => templateOf(id) === name).length;
export const countedTrials = counted.length;
export const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
