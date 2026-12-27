# Roadmap

What is done, what comes next, and what has to be true before we call it done. No dates: order matters more.

## Done: v0.1, a preview

- 32 tasks from 16 templates in six apps, frozen with a checksum each.
- One program per task gives the goal, the grader, the milestones, the scripted solution and the request together. The solution sits
  the same test as a model.
- A tester loop that tries drafts on cheap models and sorts failures into task, harness and model.
- Checked variations with a reward for every step, for CADCraft.
- Films of every task type, and models side by side with our solution.

## Next: v0.2, harder in more ways

Six of the seven task types that Sonnet 5.6 mostly fails come down to fitting shapes together, and Opus 5.6 solves nearly all of them. So:

- [ ] **By hand.** Tasks where positions aren't shown and numbers can't be typed. Parts are picked up, turned and snapped into place with the
      mouse. Tried once: a solution made of clicks alone passes the strict grader on `nest-1`.
- [ ] **One program, several oracles.** The program stays the only source of the goal. A second table turns the same `move` into picking up a
      corner and snapping it into place, where today's table types the distance. Every table has to prove itself on its own. How the work
      is done then becomes one more thing to vary, like the desktop around the app.
- [ ] **Hard for other reasons than fitting shapes,** aimed at the strongest models.
- [ ] **Scripting on and off.** More tasks that allow the app's own programming, and results that show the difference.
- [ ] **A RustGIS task that strong models fail.** There is none yet.
- [ ] **Better recovery.** If a model's own script crashes an app, restart it and go on.

*Done when* each app has at least two tasks that a strong model fails more than half the time, for more than one kind of reason.

## Easy to run

Today you build each app's image yourself, and some take long. The aim: one command, no building, and the same bytes for everybody.

- [ ] **One ready-made image per app** on GitHub's registry, with our small server inside. A version of the benchmark names the exact
      image by checksum, and every result records it. Building it yourself stays possible.
- [ ] `deskbench check` fetches an app and runs our solutions, to show that everything works before a model is paid for.
- [ ] **Licences first.** Changed apps need their source and a clear note beside them, and changed CADCraft may not carry its makers'
      marks. We would rather have our switch accepted into the app itself.
- [ ] **Adapters** for [Harbor](https://harborframework.com/docs), which several other tools can load, then for
      [Inspect](https://inspect.aisi.org.uk). Both must keep the model to screen, mouse and keyboard.

## Then: a real baseline

The runs so far chose tasks. They are not scores.

- [ ] Three clean passes over the API, same loop, same limits, for every model. Both "solved at least once" and "solved every time" are reported.
- [ ] Settle before the first run how a run counts that hits a limit unfinished. Such runs can't just disappear: they were mostly on the
      hardest tasks.
- [ ] A separate table for command-line agents, which bring their own instructions. The two are never mixed.
- [ ] Time, tokens and cost beside every result, and the effort level always stated. At its highest effort, Sonnet solved tasks it had
      given up on every time before.

## The held-out set

- [ ] Whole templates that are not in this repository, not just new numbers for the public ones.
- [ ] A published fingerprint of the set, so that anyone can check later that it never changed. Only totals are published.
- [ ] A small frozen set of variations of public tasks, to see whether a model that solves a task also solves its siblings.

## Does training on this help?

The open question, and the reason for the rewards.

- [ ] A small training run on generated tasks. Tested on new variations, on templates never trained on, on this benchmark, and on others' benchmarks.
- [ ] Whether tasks a model can already do help too, or only those at the edge of what it can.
- [ ] Reward for every step against reward at the end only.
- [ ] Variations for the other five apps.

## Later: tasks that don't wait

- [ ] **Interruptions at chosen moments.** We know every step of a solution, so a request can change exactly when it matters. CADCraft has a first version.
- [ ] **A stopped clock,** then **real time,** for agents that watch the screen all the time. Graded on speed and on the way there too.
- [ ] **Different desktops** around the app, measured against real ones with [desk-proxy](https://github.com/bennysc/desk-proxy).
- [ ] More apps, and a paper once there is a training result to report.

Ideas and broken tasks are welcome as issues.
