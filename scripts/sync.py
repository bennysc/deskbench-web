"""Copy what the site shows out of the desk-bench repository: tasks, films, trials and the roadmap.

npm run sync        (needs ../desk-bench, and its worktrees for the newest trials)
"""

from __future__ import annotations

import json
import shutil
import sys
from pathlib import Path

SITE = Path(__file__).parent.parent
BENCH = Path(sys.argv[1]).resolve()
sys.path[:0] = [str(BENCH / "scripts"), str(BENCH / "src")]

from environments import APPS, EVERY, ORACLE, SCREENS, chosen  # noqa: E402
from export_trials import counted  # noqa: E402
from gallery import TAKES  # noqa: E402

from deskbench.task import public_tasks  # noqa: E402


def write(name: str, data: object) -> None:
    text = json.dumps(data, indent=1, ensure_ascii=False) + "\n"
    (SITE / "src" / "data" / name).write_text(text, encoding="utf-8", newline="\n")


def main() -> None:
    frozen = json.loads((BENCH / "bench" / "v0.1.json").read_text(encoding="utf-8"))["tasks"]
    tasks = public_tasks(["v0.1"])
    out = []
    for name, takes in TAKES.items():
        mine = sorted((t for t in tasks if t.template == name), key=lambda t: t.id)
        out.append(
            {
                "name": name,
                "app": APPS[mine[0].app]["name"],
                "takes": takes,
                "typed": chosen(mine)[0][1],
                "versus": (BENCH / "docs" / "versus" / f"{name}.mp4").exists(),
                "tasks": [
                    {"id": t.id, "prompt": t.prompt, "steps": len(t.oracle), "limit": t.max_steps, "sha256": frozen[t.id]}
                    for t in mine
                ],
            }
        )
    write("templates.json", out)
    hand = [t for t in public_tasks() if t.id not in frozen and t.mode.endswith("by-hand")]
    write("apps.json", {"every": EVERY, "oracle": ORACLE, "screens": SCREENS, "apps": list(APPS.values()), "outside": dict(chosen(hand))})
    shutil.copy(BENCH / "docs" / "versus" / "pairs.json", SITE / "src" / "data" / "pairs.json")

    others = [str(p) for p in BENCH.parent.glob("desk-bench-*") if (p / "runs" / "tries.jsonl").exists()]
    keep = ("task", "model", "setup", "scored", "outcome", "steps", "minutes")
    trials = [{k: r[k] for k in keep} for r in counted("v0.1", others)]
    write("trials.json", trials)

    for kind in ("films", "versus"):
        shutil.copytree(BENCH / "docs" / kind, SITE / "public" / kind, dirs_exist_ok=True, ignore=shutil.ignore_patterns("*.json"))
    shutil.copy(BENCH / "docs" / "roadmap.md", SITE / "src" / "data" / "roadmap.md")
    print(len(out), "templates,", sum(len(t["tasks"]) for t in out), "tasks,", len(trials), "trials")


if __name__ == "__main__":
    main()
