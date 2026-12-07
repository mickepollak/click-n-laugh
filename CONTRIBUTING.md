# Working together on Click n Laugh

This guide is for a team that is still learning Git. You do **not** need to be an
expert — just follow the steps and ask when you get stuck.

## The three rules

1. **Never work directly on `main`.** Create your own branch and open a Pull Request (PR).
2. **Only edit the files listed for your part.** In particular, only the integrator
   edits `src/App.jsx`.
3. **Update `main` before you start each day** (step 1 below). This keeps conflicts small.

## One-time setup

1. Ask the repo owner (`mickepollak`) to invite your GitHub account.
2. Accept the invitation (check your email or github.com/notifications).
3. Install [Node.js](https://nodejs.org) (version 20 or newer) and Git.
4. Clone the repo and install dependencies:

   ```bash
   git clone https://github.com/mickepollak/click-n-laugh.git
   cd click-n-laugh
   npm install
   npm run dev
   ```

5. Open the URL Vite prints (usually http://localhost:5173).

> Prefer buttons over the terminal? [GitHub Desktop](https://desktop.github.com) or
> the Source Control panel in VS Code can do everything below. The commands are here
> so you can learn what is happening.

## Your part

| Part | Branch | Files you own | What it does |
|------|--------|---------------|--------------|
| 1 | `feat/game-core` | `src/components/ReactionTest.jsx`, `src/components/ReactionTest.css`, `src/utils/pickRandom.js` | The click game: score, misses, game over |
| 2 | `feat/results-stats` | `src/pages/Results.jsx`, `src/pages/Results.css` | Results page after game over: score, misses, best time |
| 3 | `feat/theme` | `src/index.css`, `src/App.css` | Dark theme, layout, responsive styling |
| 4 | `feat/settings` | `src/components/Settings.jsx`, `src/components/Settings.css`, `src/hooks/useSettings.js` | Delay range and "reset stats" |
| 5 | `homePageWithRoutes` | `src/pages/Home.*`, `src/pages/Levels.*`, `src/pages/Login.*`, `src/pages/Register.*`, `src/components/LogoutButton.*`, `src/components/BackButton.jsx`, `src/components/BackButton.css`, `src/components/LevelButton.jsx`, `src/assets/logo.webp` | Home page, level picker, login/register and moving between pages |
| 6 | `feat/result-animation` | `src/components/ResultAnimation.*`, `src/components/CoolEmoji.*`, `src/components/LaughingEmoji.*`, `src/utils/quotes.js` | Emoji, funny quote and shake/pop after each round |

The GitHub Issues ("Part 1 – ..." etc.) contain the details for each part.
Comment on your issue if anything is unclear.

## How the game works

- After a random wait, the box shows a **click target** (green) or a **trap** (30% of the time):
  a random meme from the [Imgflip API](https://imgflip.com/api), or plain red if the memes can't load.
- **+1 point** for clicking green within the level's time limit (easy 1.5 s, medium 1 s, hard 0.6 s),
  and **+1 point** for *not* clicking a trap for 1 second.
- A **miss** is clicking too early, clicking a trap, or being too slow on green.
  **3 misses = game over** (`MAX_MISSES` in `ReactionTest.jsx`). Misses never take points away.
- After each round the box shows a cool emoji (point) or a laughing emoji (miss),
  what happened, and a random funny quote.
- After the 3rd miss the box says "Game over!". Clicking it opens the **results page**
  (`/results`) with the final score, misses and best reaction time.
- The game shows its own live score, misses and best reaction time under the box.
- The memes are fetched once when the game loads (`fetchMemeUrls` in `ReactionTest.jsx`), and
  `pickRandom` picks one for each round. It is preloaded during the wait, so it shows instantly.

## How the parts connect

```jsx
// App.jsx (integrator only)
function GameRoute({ clickTimeMs }) {
  const navigate = useNavigate();

  function handleGameOver(score, misses, bestTime) {
    navigate("/results", { state: { score, misses, bestTime } });
  }

  return <ReactionTest clickTimeMs={clickTimeMs} onGameOver={handleGameOver} />;
}

<Route path="/levels/medium" element={<GameRoute clickTimeMs={1000} />} />
<Route path="/results" element={<Results />} />
```

- `ReactionTest` calls `onGameOver(score, misses, bestTime)` **once**: when the player
  clicks the "Game over!" box. Nothing is sent during a game.
- You must be logged in to play. `ProtectedRoute` in `App.jsx` sends logged-out players
  to `/login`. Accounts are saved in this browser's localStorage (`users`) and the
  logged-in player in `currentUser`. There is no server, so this is a demo login, not real security.
- `Results` reads those three values from `location.state`. If someone opens
  `/results` directly (no game played), it sends them to `/levels`.
- `clickTimeMs` is the time limit on green. `App.jsx` sets it per level route
  (`/levels/easy` 1500, `/levels/medium` 1000, `/levels/hard` 600).
- `ReactionTest` also accepts `minDelayMs` and `maxDelayMs` (the random wait,
  default 1000 to 4000). A settings page (Part 4) could set these later.
- After each round, `ReactionTest` shows
  `<ResultAnimation outcome="point" | "miss" message={...} quote={...} hint={...} />`.
  The quote is picked with `pickRandom` from the lists in `src/utils/quotes.js`.
- The best reaction time is saved by the game in localStorage under `bestTime`.
- Give new props sensible defaults (for example `minDelayMs = 1000`) so your
  component still works on its own.
- Shared CSS class names: `.app`, `.reaction-tester`, `.result-animation`, `.results-container`.

## Daily workflow

### 1. Update `main`

```bash
git switch main
git pull
```

### 2. Switch to your branch

```bash
git fetch            # only needed the first time
git switch feat/game-core
```

Replace `feat/game-core` with your branch from the table.

### 3. Make a small change and test it

```bash
npm run dev
```

Save your file, look at the browser, repeat. Keep changes focused on your part.

### 4. Commit

```bash
git status           # check which files changed
git add src/components/ReactionTest.jsx
git commit -m "Add random delay to reaction test"
```

Commit small and often. Write the message as "what I did", not "changes".

### 5. Push

```bash
git push
```

### 6. Open a Pull Request

On GitHub you will see a **Compare & pull request** button for your branch.
Click it, fill in the template, and press **Create pull request**.

Ask one teammate to review it. When it is approved, the integrator merges it and
deletes the branch.

## Staying up to date

If someone else's PR was merged while you were working:

```bash
git switch main
git pull
git switch feat/your-branch
git merge main
```

Resolve any conflicts (see below), then `git push`.

## Merge conflicts (don't panic)

A conflict means two people changed the same lines. Git marks them like this:

```
<<<<<<< HEAD
your code
=======
their code
>>>>>>> main
```

Open the file, keep the correct code, delete the `<<<<<<<`, `=======`, and
`>>>>>>>` lines, save, then:

```bash
git add <file>
git commit
```

If you are unsure which version is right, **stop and ask in the group chat**.
Never delete files to make a conflict "go away".

## If something goes wrong

- Undo your last commit but keep the changes: `git reset --soft HEAD~1`
- See what you changed: `git diff` and `git status`
- Throw away changes to one file: `git restore <file>` (this is permanent)
- **Never run `git push --force`.** Ask for help instead.
- You can always clone the repo again in a new folder as a last resort. Your work
  on GitHub is not lost.

## Small glossary

| Word | Meaning |
|------|---------|
| repo | The project folder tracked by Git |
| branch | Your own line of work, separate from `main` |
| commit | A saved snapshot of your changes |
| push | Upload your commits to GitHub |
| pull | Download other people's commits |
| PR (Pull Request) | "Please review and merge my branch" |
| merge | Combine a branch into `main` |

## Only the integrator does this

- Edit `src/App.jsx` and wire all the parts together.
- Merge PRs into `main`.
- In an emergency, bypass branch protection. Otherwise, use a PR like everyone else.
