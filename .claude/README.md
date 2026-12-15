# Agentic dev kit

Most of the agents and skills in this folder were not written for this project. They come from [agentic-dev-kit](https://github.com/renaudcollet/agentic-dev-kit), Renaud Collet's Claude Code kit, reused across projects.

The kit is generic: some skills cover technologies this project may not use. Project-specific guidance lives in the `CLAUDE.md` or `AGENTS.md` at the project root.

## Contents

- `agents/`: subagents for independent checks (review, accessibility, performance, e2e tests).
- `skills/`: conventions loaded when a task calls for them. A few only run on demand, such as `/project-setup`.
- `.kit-sync.json`: the kit version copied here, with a hash of each file. Do not edit it by hand.

The kit's README describes each skill and agent.

## Changing a file

- **Useful to other projects**: change it in the kit, then sync again.
- **Specific to this project**: edit it here. The next sync detects the change and keeps the file, which then no longer receives kit updates.

## License

MIT, Copyright (c) 2026 Renaud Collet. [Full text](https://github.com/renaudcollet/agentic-dev-kit/blob/main/LICENSE).
