# Arctic Web Design

## Development Setup Requirements

- [just](https://github.com/casey/just) — command runner for the recipes in the `justfile`
- [sbx](https://docs.docker.com/ai/sandboxes/) — Docker Sandboxes CLI, signed in with `sbx login`
- [Lefthook](https://lefthook.dev/) — runs the checks before each commit
- [Node.js](https://nodejs.org/) 26, the version in `client/.nvmrc`
- [pnpm](https://pnpm.io/) 12, the version in `client/package.json`
- [.NET SDK](https://dotnet.microsoft.com/download) 11, the version in `server/global.json`

## Usage

After cloning, activate the Git hook and install the packages:

```sh
just setup
```

Start Claude in a Docker sandbox with this repo mounted as the workspace:

```sh
just sandbox
```
