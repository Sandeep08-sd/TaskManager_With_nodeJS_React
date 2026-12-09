# Phase 0: Setup & Tools

Tasks: **P0-01 → P0-05**. Time: about 1–2 hours.

---

## P0-01 · Install Node.js LTS with nvm

**Learn**
- **Node.js** runs JavaScript *outside* the browser. You'll use it for build tools (Vite) and
  for the API server.
- **npm** is Node's package manager. It downloads libraries into `node_modules/`.
- **nvm-windows** lets you install several Node versions side by side and switch between them.
- **LTS** (Long Term Support) versions are even-numbered (22, 24, 26) and get security fixes for
  about 30 months. Always use LTS for real projects.

**Do** (in **PowerShell as Administrator**):
```powershell
nvm --version          # must be 1.2.x or newer (1.1.10 had the crash you saw)
nvm list available     # look at the LTS column
nvm install lts
nvm list               # note the exact version installed
nvm use <that-version>
```
Close it, open a **normal** terminal in VS Code (`` Ctrl+` ``):
```powershell
node -v
npm -v
```

**Check yourself:** What's the difference between Node and npm? Why not use the newest odd-numbered version?

---

## P0-02 · Run your first JavaScript file with Node

Create `learning/p0-setup/hello.js`:
```js
const name = "Kiran";
console.log(`Hello ${name}, Node version is ${process.version}`);
```
Run it from the repo root:
```powershell
node learning/p0-setup/hello.js
```

**Learn:** `process` exists only in Node. In a browser you'd have `window` and `document`
instead. Same language, different **runtime**, so different built-in objects.

**Check yourself:** Would `document.getElementById(...)` work in this file? Why not?

---

## P0-03 · VS Code setup

Install these extensions (Ctrl+Shift+X):
| Extension | Why |
|---|---|
| **ESLint** | Shows bugs and bad patterns as you type |
| **Prettier – Code formatter** | Formats code automatically, so you never argue about style |
| **Error Lens** | Shows errors inline, at the end of the line. Great while learning |
| **PostgreSQL** (later, P6) | Run SQL from VS Code |

Settings (Ctrl+,): turn on **Format On Save** and set **Default Formatter** to Prettier.

Learn these shortcuts: `Ctrl+P` (open file), `Ctrl+Shift+P` (command palette), `F12` (go to
definition), `Shift+F12` (find references), `F2` (rename symbol), `` Ctrl+` `` (terminal).

---

## P0-04 · Git essentials

| Command | What it does |
|---|---|
| `git status` | What changed? What's staged? **Run it constantly.** |
| `git add <file>` / `git add .` | Stage changes for the next commit |
| `git commit -m "msg"` | Save a snapshot |
| `git log --oneline` | History |
| `git diff` | Unstaged changes, line by line |
| `git restore <file>` | Throw away unstaged changes in a file (careful!) |

**Learn:** the **staging area** lets you choose exactly which changes go into a commit,
so one commit = one logical change.

**Good commit message:** `Add WorkItem type with state union`. It says what changed and why.
**Bad:** `changes`, `fix`, `wip`.

---

## P0-05 · Make your first commit

Your repo has no commits yet, and your branch is called `master`. Many teams now use `main`:
```powershell
git branch -m master main     # optional: rename the branch
git status                    # read the list: is anything there that shouldn't be committed?
git add .
git commit -m "Add project scaffold, learning docs and progress tracker"
git log --oneline
```

✅ Then tell Claude: **"done P0-01 to P0-05"**.
