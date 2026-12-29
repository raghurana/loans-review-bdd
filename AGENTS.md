## Technical Requirements for the Project

- Strictly Typescript only. No javascript or other languages allowed.
- Next.js App Router for the web UI. 
- Use Zustand for complex state management i.e if a component/hook has more than 1 useState
- Use AWS Amplify Gen 3 for the full-stack app, including the backend.
- Use email-based authentication.
- Use @cucumber/cucumber for BDD testing.
- Use jest with typescript for unit testing.

## CodeGraph

- Before answering code questions or editing source, use `codegraph_codegraph_explore` in OpenCode. If MCP is unavailable, run `codegraph explore "<query>"` from the repo root.
- Query by symbol, file path, or question. To trace a flow, include both endpoints, e.g. `codegraph explore "reviewDecision decideApplication"`.
- Treat returned source as already read. Review callers and dependencies before editing. Use direct reads or search for missing details, unindexed files, or files flagged as stale.
- If the repo has no index, use direct reads and search. Let the user know they can run `codegraph init --local-only`.
