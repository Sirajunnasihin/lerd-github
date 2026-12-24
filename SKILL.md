---
name: lerd-github
description: Check and pull a lerd site's GitHub repository. Use when the user asks to pull, sync or check for new commits from GitHub.
---

# github

- `github_status` with `site`: fetches and reports branch, ahead/behind and local changes.
- `github_pull` with `site`: fast-forward only. It never merges, rebases or discards local work.

After a pull, follow the "Next steps" it prints; take a database snapshot before migrating.
