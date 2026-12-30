set dotenv-load := true
set quiet := false

[windows]
set shell := ["powershell", "-NoLogo", "-Command"]

default:
    @just --list

[unix]
ensure-env:
	@test -f .env || cp .env.example .env

[windows]
ensure-env:
    @if (!(Test-Path .env)) {\
        Copy-Item -Path .env.example -Destination ./.env\
    }

init: ensure-env
    docker compose up -d --build

# Start project
start *ARGS:
    docker compose up -d  {{ARGS}}

# Restart service(s)
restart *ARGS:
    docker compose restart {{ARGS}}

# Stop service(s)
stop *ARGS:
    docker compose stop {{ARGS}}

# Remove service(s)
down *ARGS:
    docker compose down {{ARGS}}

# Run database migrations: up, down, redo, create <name>
migrate +ARGS='up':
    docker compose exec backend npm run migrate {{ARGS}}

migrate-fresh:
    docker compose exec backend node-pg-migrate down 0 --timestamp