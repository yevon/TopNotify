# TopNotify development

## Windows app and native code

Start at `TopNotify/Program.cs`. Shared settings and notification lifetime live under `TopNotify/Common/`, interception under `TopNotify/Daemon/` and desktop UI integration under `TopNotify/GUI/`. Check lifetime, placement, multi-monitor DPI, shutdown and settings persistence with disposable inputs when relevant.

Use the Windows solution `TopNotify/TopNotify.sln` with a compatible MSBuild, .NET SDK, Windows SDK and C++ toolset. Verify the target framework in `TopNotify/TopNotify.csproj` and the selected architecture and toolset in `TopNotify.Native/TopNotify.Native.vcxproj`. A frontend build does not compile `TopNotify.Native/WindowFinder.cpp`.

Before a full build, inspect `ScriptsURL` and the Node-based pre/post-build targets. They execute code fetched from a moving upstream branch. Verify the actual scripts and environment before running them. Report skipped native checks explicitly. The finish-build batch files can sign packages. Never use them as a smoke test.

## React settings UI

Work in `TopNotify/src-vite/`. Check `.bun-version` and `.node-version` for the separate tool pins. Respect `package-lock.json` for dependency changes. Avoid introducing a second lockfile just to run a script.

| Purpose | Command |
| --- | --- |
| Local Vite server | `bun run dev` runs the version guard and forces Bun for Vite. |
| Static checks | `bun run lint` invokes the project's ESLint configuration. |
| Bundle | `bun run build` empties the configured `TopNotify/dist/` output. Check for local artifacts first. |

The UI manifest has no test target. Verify the affected interaction in the correct host and distinguish a browser preview from native integration.
