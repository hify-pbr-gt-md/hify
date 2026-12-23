set dotenv-load := true
set quiet := false

default:
    @just --list

ensure-env:
	@test -f .env || cp .env.example .env

[arg('FLAGS', pattern='^(--seed|-s)( (--seed|-s))*$')]
init *FLAGS: ensure-env
    test -f .env || cp .env.example .env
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
