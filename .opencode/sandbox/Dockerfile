# syntax=docker/dockerfile:1.7

# OpenCode Evolving Sandbox — Base Template
# Ubuntu 24.04 with core tools + pre-installed runtimes discovered from
# session ses_21bc5d854ffe0AAseMp9HvT5VX (AI Training Assistant Platform).
# The RUNTIME_PACKAGES zone is auto-updated after each session.
# Stored per-project at .opencode/sandbox/Dockerfile.

FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

# ── System packages ──────────────────────────────────────────────────
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
      build-essential \
      ca-certificates \
      curl \
      gawk \
      git \
      jq \
      libffi-dev \
      libpq-dev \
      libssl-dev \
      procps \
      python3 \
      python3-dev \
      python3-pip \
      python3-venv \
      ripgrep \
      unzip \
      wget \
    && rm -rf /var/lib/apt/lists/*

# ── Node.js 20 (LTS) ────────────────────────────────────────────────
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*

# ── Python packages (backend-dev + tester) ───────────────────────────
RUN pip3 install --break-system-packages --no-cache-dir \
    fastapi \
    "uvicorn[standard]" \
    "sqlalchemy[asyncio]>=2.0" \
    asyncpg \
    alembic \
    "pydantic>=2.0" \
    pydantic-settings \
    "python-jose[cryptography]" \
    "passlib[bcrypt]" \
    python-multipart \
    "openai>=1.0" \
    httpx \
    "pytest>=8" \
    pytest-asyncio \
    aiosqlite \
    mypy \
    email-validator \
    "bcrypt>=4.2.1" \
    types-passlib \
    types-python-jose

# ── Verify critical packages work ────────────────────────────────────
RUN python3 -c "import bcrypt; bcrypt.hashpw(b'test', bcrypt.gensalt())" \
    && python3 -c "from passlib.context import CryptContext; CryptContext(schemes=['bcrypt'])" \
    && python3 -c "from sqlalchemy import create_engine; create_engine('sqlite://')"

# ── npm global tools (frontend-dev + tester) ─────────────────────────
RUN npm install -g typescript ts-node

# ── Package manager config (reduce output noise in sandbox) ──────────
RUN npm config set fund false \
    && npm config set audit false \
    && npm config set progress false \
    && npm config set loglevel warn

RUN pip3 config --global set global.quiet 1 \
    && pip3 config --global set global.no-input 1

# Create workspace mount point (root-owned, matching bind mount from host)
RUN mkdir -p /workspace

# --- RUNTIME_PACKAGES_START ---
# (auto-updated after each session with discovered packages)
# --- RUNTIME_PACKAGES_END ---

WORKDIR /workspace

# Keep container alive for `docker exec` commands
CMD ["sleep", "infinity"]
