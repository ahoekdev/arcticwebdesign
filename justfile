# Show all available recipes
default:
    @just --list --list-submodules

# Start Claude in a Docker sandbox for this repo
sandbox:
    sbx run claude

# Everything in client
mod client

# Web app (client/apps/web)
mod web 'client/apps/web'
