# @repo/tools

A collection of shared scripts for automating the monorepo while ensuring consistency across packages.

## Scripts

### Bin Scripts

Simple shell scripts for common development tasks:

- `run-wrangler-deploy`: Deploy using Wrangler
- `run-changeset-new`: Create a changeset

### Runx CLI

A TypeScript-based CLI for more complex automation tasks. While the bin scripts work well for simple tasks, the runx CLI provides better type safety and more sophisticated programmatic control.

Usage:

```bash
pnpm runx <command> [options]
```

Available commands:

- `deploy-published-workers`: Deploy Cloudflare Workers (based on which packages changesets marked as published in the release).

Node.js runs the CLI directly, without a build step. Relative imports need the `.ts` extension.
