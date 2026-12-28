#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const args = new Set(process.argv.slice(2));
if (args.has('--help') || args.has('-h')) {
  console.log(`
Install /handoff and /resume for Google Antigravity and Claude Code.

Options:
  --antigravity   Install only for Google Antigravity (~/.gemini/config/skills)
  --claude        Install only for Claude Code (~/.claude/commands)
  --no-gitignore  Skip adding HANDOFF.md to global gitignore
  --dry-run       Preview actions without modifying files
  -h, --help      Show this help
`.trim());
  process.exit(0);
}

const dryRun = args.has('--dry-run');
const onlyAg = args.has('--antigravity');
const onlyClaude = args.has('--claude');
const installAg = onlyAg || (!onlyAg && !onlyClaude);
const installClaude = onlyClaude || (!onlyAg && !onlyClaude);
const setupGitignore = !args.has('--no-gitignore');

const home = os.homedir();
const root = path.resolve(__dirname, '..');

function copyNormalized(src, dest) {
  if (!fs.existsSync(src)) {
    throw new Error(`Source file missing: ${src}`);
  }
  if (dryRun) {
    console.log(`[dry-run] copy -> ${dest}`);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const content = fs.readFileSync(src, 'utf8').replace(/\r\n/g, '\n');
  fs.writeFileSync(dest, content, { encoding: 'utf8' });
  console.log(`[ok] ${dest}`);
}

function ensureGlobalGitignore() {
  try {
    let ignorePath = '';
    try {
      ignorePath = execFileSync('git', ['config', '--global', '--get', 'core.excludesfile'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore']
      }).trim();
    } catch (_) {
      ignorePath = '';
    }

    if (!ignorePath) {
      ignorePath = path.join(home, '.gitignore_global');
      const gitSafe = ignorePath.replace(/\\/g, '/');
      if (dryRun) {
        console.log(`[dry-run] git config --global core.excludesfile "${gitSafe}"`);
      } else {
        execFileSync('git', ['config', '--global', 'core.excludesfile', gitSafe], { stdio: 'ignore' });
      }
    } else if (ignorePath.startsWith('~/') || ignorePath.startsWith('~\\')) {
      ignorePath = path.join(home, ignorePath.slice(2));
    }

    if (dryRun) {
      console.log(`[dry-run] ensure HANDOFF.md in ${ignorePath}`);
      return;
    }

    fs.mkdirSync(path.dirname(ignorePath), { recursive: true });
    if (!fs.existsSync(ignorePath)) {
      fs.writeFileSync(ignorePath, 'HANDOFF.md\n', 'utf8');
      console.log(`[ok] Created global gitignore: ${ignorePath}`);
      return;
    }

    const raw = fs.readFileSync(ignorePath, 'utf8');
    const lines = raw.split(/\r?\n/).map((l) => l.trim());
    if (!lines.includes('HANDOFF.md')) {
      const sep = raw.length > 0 && !raw.endsWith('\n') ? '\n' : '';
      fs.appendFileSync(ignorePath, `${sep}HANDOFF.md\n`, 'utf8');
      console.log(`[ok] Added HANDOFF.md to ${ignorePath}`);
    } else {
      console.log(`[skip] HANDOFF.md already present in ${ignorePath}`);
    }
  } catch (err) {
    console.warn(`[warn] Global gitignore skipped: ${err.message}`);
  }
}

try {
  if (installAg) {
    const agDir = path.join(home, '.gemini', 'config', 'skills');
    copyNormalized(path.join(root, 'skills', 'handoff', 'SKILL.md'), path.join(agDir, 'handoff', 'SKILL.md'));
    copyNormalized(path.join(root, 'skills', 'resume', 'SKILL.md'), path.join(agDir, 'resume', 'SKILL.md'));
  }

  if (installClaude) {
    const claudeDir = path.join(home, '.claude', 'commands');
    copyNormalized(path.join(root, 'commands', 'handoff.md'), path.join(claudeDir, 'handoff.md'));
    copyNormalized(path.join(root, 'commands', 'resume.md'), path.join(claudeDir, 'resume.md'));
  }

  if (setupGitignore) {
    ensureGlobalGitignore();
  }

  console.log('\nInstallation complete. Reload Antigravity (Developer: Reload Window) if open.');
} catch (err) {
  console.error(`[error] ${err.message}`);
  process.exit(1);
}