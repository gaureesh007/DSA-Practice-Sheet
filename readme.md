# DSA Practice Sheet: Basics to Dynamic Programming

A single-page tracker for practising data structures and algorithms. Tick a problem when you solve it, and your progress is saved to your own GitHub repository.

**Live site:** `https://<your-project>.vercel.app`

## Why I made it

This is my personal DSA sheet. It shows me what I have solved and what is left, without spreadsheets or sign-ups, and keeps my progress through a closed tab, a cleared browser or a change of device. It will grow with me: in the future I will add my own problems and questions.

## Mindset

- **Consistency beats intensity.** One or two problems a day is better than twenty in one weekend.
- **Understand, then tick.** A problem counts only if I can solve it again without looking.
- **Try first.** Spend 20 to 30 minutes on a problem before reading a solution.
- **Follow patterns.** Learn the idea behind a group of problems instead of memorising answers.
- **Revisit.** Redo hard problems after a few days.

## Features

- 16 steps, from basic maths and recursion to graphs and dynamic programming
- Easy, Medium and Hard tags with a count for each
- Search, difficulty filters and an "Unsolved" view
- Overall and per-step progress bars
- Light and dark themes
- Optional sync to GitHub

## How it was made

The sheet is plain HTML, CSS and JavaScript, with no framework and no build step. I built it with help from Claude, an AI assistant.

The structure follows [Striver's A2Z DSA sheet](https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2). It is reconstructed by topic, not copied, so some problems and LeetCode numbers may differ.

| File | Purpose |
|---|---|
| `index.html` | The sheet: problem list, design, filters and progress |
| `sync.js` | Saves progress to `progress.json` on GitHub |

## Setup

### 1. Get the code

Fork this repository, or upload `index.html` and `sync.js` to a new one. Keep both files at the top level. This line must be just above `</body>` in `index.html`:

```html
<script src="sync.js"></script>
```

### 2. Create a progress repository

Create a second, **private** repository named `dsa-progress` and tick **Add a README**. Keeping progress separate stops every tick from redeploying the site.

### 3. Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Choose **Add New → Project** and import the site repository.
3. Set the framework preset to **Other** and leave the build settings empty.
4. Click **Deploy**, then open the address listed under **Domains**.

### 4. Create a GitHub token

1. Profile photo → **Settings → Developer settings**.
2. **Personal access tokens → Fine-grained tokens → Generate new token**.
3. Under **Repository access**, select only `dsa-progress`.
4. Under **Permissions**, set **Contents** to **Read and write**.
5. Generate the token and copy it.

### 5. Connect

Click **GitHub sync** on the site, enter `username/dsa-progress`, then paste the token. Do this once on each device.

> **Never commit your token or share it in a screenshot.** It is stored only in your browser.

## Troubleshooting

| Problem | Fix |
|---|---|
| Vercel shows 404 | Check that `index.html` is at the top level of the repository |
| No **GitHub sync** button | Check the `sync.js` filename and the script line |
| `sync failed (401)` | The token is wrong or expired |
| `sync failed (403)` | Give the token **Contents: Read and write** |
| `sync failed (404)` | Check the repository name and the token's repository access |
| `sync failed (Failed to fetch)` | Check your internet or ad blocker |

## Author

Gaureesh Keshari, B.Tech Computer Science, United College of Engineering and Research