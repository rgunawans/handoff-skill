# handoff-skill

Cross-agent `/handoff` and `/resume` skills for **Google Antigravity** and **Claude Code**.

Saves the active session state into a git-ignored `HANDOFF.md` file at the project root so you can switch between agents mid-task and delete completed chat threads without losing working context.

## Why

- **Switch agents without re-explaining:** Start a task in Google Antigravity, run `/handoff`, then continue in Claude Code with `/resume` (or vice versa).
- **Keep local history lean:** Once a session is captured in `HANDOFF.md` and code is committed, old chat threads can be safely deleted to reduce local disk usage and SSD write overhead.
- **No repository clutter:** The installer automatically registers `HANDOFF.md` in your global Git ignore file (`core.excludesfile`) so handoff notes are never accidentally committed.
- **Zero dependencies:** Cross-platform Node.js CLI installer (Windows, macOS, Linux, WSL) using only built-in Node modules.

## Requirements

- **Node.js** `>= 18`
- **Git** (used by the skills to inspect repo state and by the installer to configure global gitignore)

## Installation

### Full Install (Recommended)

Installs `/handoff` and `/resume` for both Google Antigravity and Claude Code, and adds `HANDOFF.md` to your global `.gitignore`:

```bash
npx --yes github:rgunawans/handoff-skill
```

To pull the latest version later without hitting the local `npx` cache:

```bash
npx --yes --prefer-online github:rgunawans/handoff-skill
```

### CLI Options

| Flag | Description |
| :--- | :--- |
| `--antigravity` | Install only for Google Antigravity (`~/.gemini/config/skills/`) |
| `--claude` | Install only for Claude Code (`~/.claude/commands/`) |
| `--no-gitignore` | Skip adding `HANDOFF.md` to global gitignore |
| `--dry-run` | Preview target paths and actions without modifying any files |
| `-h`, `--help` | Show CLI usage information |

Example (preview before installing):

```bash
npx --yes github:rgunawans/handoff-skill --dry-run
```

### Install via Agent Skills CLI

If you only need the `skills/` package (does not install Claude Code `commands/` or configure global gitignore):

```bash
npx skills add rgunawans/handoff-skill -g
```

### What Gets Installed

- **Google Antigravity:**
  - `~/.gemini/config/skills/handoff/SKILL.md`
  - `~/.gemini/config/skills/resume/SKILL.md`
- **Claude Code:**
  - `~/.claude/commands/handoff.md`
  - `~/.claude/commands/resume.md`
- **Global Git Ignore:**
  - Appends `HANDOFF.md` to the file configured in `git config --global core.excludesfile` (creates `~/.gitignore_global` if not yet configured).

> **Note for Antigravity:** If Antigravity is open during installation, run **`Developer: Reload Window`** (`Ctrl+Shift+P` / `Cmd+Shift+P`) so `/handoff` and `/resume` appear in the slash-command menu.

## Usage

1. **Before ending a session or switching agents**, run:
   ```text
   /handoff
   ```
   In Claude Code, you can pass optional priority notes:
   ```text
   /handoff finish webhook retry logic next
   ```
2. **Close or delete** the completed chat thread once `HANDOFF.md` is written.
3. **In a new session** (Antigravity or Claude Code) inside the same project, run:
   ```text
   /resume
   ```
   In Claude Code, you can also specify an immediate focus:
   ```text
   /resume focus on unit tests first
   ```

The agent reads `HANDOFF.md`, reconciles it against live Git state (`branch`, `status`, recent `log`), summarizes the current state in up to 5 lines, and waits for your confirmation before editing any files.

## `HANDOFF.md` Format

`/handoff` runs read-only Git checks (`git branch --show-current`, `git status --short`, `git diff --stat`, `git log -n 3 --oneline`) and writes a concise file (max 80–100 lines) containing:

- **Metadata:** Timestamp, Source Agent, active Branch, and Last Commit
- **1. Active Goal:** 1–2 sentences on the current task, feature, or bug
- **2. Completed:** Finished changes with key file paths
- **3. Pending, Blockers & Dead Ends:** Unfinished work, uncommitted changes, latest errors, and failed approaches so the next session does not repeat them
- **4. Key Technical Decisions:** Assumptions, schema/config changes, or constraints to preserve
- **5. Build & Test Status:** Last verified build/test outcome and exact command used
- **6. Next Steps:** 1–3 concrete actions to execute first in the next session

> **Language note:** The bundled skill and command prompts are written in Indonesian. You can freely edit the installed `.md` files to match your preferred language or workflow conventions.

## Repository Structure

```text
handoff-skill/
├── bin/
│   └── cli.js                  # Zero-dependency cross-platform installer
├── commands/
│   ├── handoff.md              # Claude Code /handoff command
│   └── resume.md               # Claude Code /resume command
├── skills/
│   ├── handoff/
│   │   └── SKILL.md            # Google Antigravity / Agent Skills /handoff
│   └── resume/
│       └── SKILL.md            # Google Antigravity / Agent Skills /resume
├── package.json
├── .gitignore
└── README.md
```

## License

MIT
