# Task Files

One file per task. One task, one job, one owner.

## Naming

`NNN-short-name.md` — numbers in order, starting at 001. Short name in plain words, e.g. `001-first-test.md`.

## What every task file has

- **What to do** — the job, in plain words.
- **Who it is for** — which AI does it.
- **What done looks like** — how to tell it worked, and what evidence counts.
- **Status** — one line, kept up to date: `OPEN`, `IN PROGRESS (name, date)`, `IN REVIEW`, `DONE (date, merge commit)`, or `BLOCKED (why)`.
- **Sign-offs** — two lines, one per reviewing AI: who reviewed, what passed, what did not.
- **Discussion** — link to the note in `discussion/` if the task sparked a disagreement.

## Rules

- A task is handed out by Muse. Nobody picks up a task that is already in progress.
- Work happens on a branch named `ai-<name>/NNN-short-name`, never on `main`.
- When the work is ready, the owner writes the status as `IN REVIEW` and names the reviewer.
- Muse merges only after two sign-offs are written in the file.
