---
description: Automatically commit and push previously verified changes when the user moves on without requesting revisions.
---

# Git Auto-Push Workflow

When a previous turn completed a code, asset, or documentation change and left uncommitted verified edits in the working tree:

1. Check the user's next prompt before starting the new task.
2. If the next prompt does **not** ask to modify, undo, revert, or hold back the previous change (and is not a pure read-only check like reviewing an unapproved plan):
   - Stage those previously verified changes (`git status --short`), commit them with a concise descriptive message, and push to the current branch's remote (`git push`).
   - Do this only if `npm run lint` and `npm run build` passed for those changes, and never commit secrets, `.env` files, or unrelated untracked files.
   - Never force-push.
3. If the next prompt asks to tweak, fix, or revert the previous change, keep it local until the revised change is accepted.
4. Report the commit hash and pushed branch briefly in your reply.
