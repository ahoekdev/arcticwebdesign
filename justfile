# Show all available recipes
default:
    @just --list --list-submodules

# Activate the Git hook and install the packages and test browser, once after cloning
setup:
    lefthook install
    just client install
    just web install-browser

# Start Claude in a Docker sandbox for this repo
sandbox:
    sbx run claude

# Everything in client
mod client

# Web app (client/apps/web)
mod web 'client/apps/web'

# Mobile app (client/apps/mobile)
mod mobile 'client/apps/mobile'
