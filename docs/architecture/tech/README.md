# Technical architecture directory

Canon entry: [TECH_ARCHITECTURE.md](TECH_ARCHITECTURE.md).

## Splitting rules

- Keep `TECH_ARCHITECTURE.md` to one reviewable screen. When a topic outgrows it, add a shard named
  `TECH-<topic>.md` in this directory and link it from `TECH_ARCHITECTURE.md`.
- A shard owns one boundary or subsystem; it never restates the whole architecture.
- Authority: `../sdkwork-specs/DOCUMENTATION_SPEC.md` §2.
