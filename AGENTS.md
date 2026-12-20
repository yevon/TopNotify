# TopNotify

- Match the layer. Windows app and daemon use .NET, native integration uses C++, and the React UI uses Bun for Vite development in `TopNotify/src-vite/`. There is no root JS workspace.
- Read [build boundaries](Docs/agent-workflows.md) before native builds or packaging. IgniteView's MSBuild targets fetch and execute remote JavaScript through Node. Keep those hooks separate from frontend-only checks.
- Use synthetic notifications. Keep real notification content, signing credentials and personal paths out of fixtures and logs. Signing, installing and publishing require explicit scope.

## Starting work on main

If the current branch is `main`, record staged, unstaged and untracked changes. Pull the latest remote `main` with `git pull --ff-only origin main`, then create and switch to a new task branch in this checkout before editing. If local changes would block the pull, preserve them first with `git stash push --include-untracked`, then restore that specific stash with `git stash apply --index` on the new branch. Verify the files and staging state before dropping the stash. Stop and report conflicts or divergent history without discarding changes. If already on a working branch, continue there.
