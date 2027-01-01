# Arctic Web Design

## Development Setup Requirements

- [just](https://github.com/casey/just) — command runner for the recipes in the `justfile`
- [sbx](https://docs.docker.com/ai/sandboxes/) — Docker Sandboxes CLI, signed in with `sbx login`
- [Node.js](https://nodejs.org/) 26, the version in `client/.nvmrc`
- [pnpm](https://pnpm.io/) 12, the version in `client/package.json`

## Usage

Start Claude in a Docker sandbox with this repo mounted as the workspace:

```sh
just sandbox
```
