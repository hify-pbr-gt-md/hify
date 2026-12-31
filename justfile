set dotenv-load := true
set quiet := false

[windows]
set shell := ["powershell", "-NoLogo", "-NoProfile", "-Command"]

default:
    @just --list

[unix]
ensure-env:
    @test -f .env || cp .env.example .env
    @grep -qE '^BETTER_AUTH_SECRET=.+' .env || printf '\nBETTER_AUTH_SECRET=%s\n' "$(openssl rand -hex 32)" >> .env

[windows]
ensure-env:
    @if (!(Test-Path .env)) {\
        Copy-Item -Path .env.example -Destination ./.env\
    }
    @if (!(Select-String -Path .env -Pattern '^BETTER_AUTH_SECRET=.+' -Quiet)) {\
        Add-Content .env ("`nBETTER_AUTH_SECRET=" + [guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N'))\
    }

init: ensure-env
    docker compose run --rm frontend -c "pnpm install"
    npm i --prefix services/backend
    docker compose up -d --build
    just migrate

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
    docker compose exec backend npm run migrate down 0 --timestamp