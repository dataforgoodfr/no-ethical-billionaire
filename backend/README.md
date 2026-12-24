# Backend

## Installation

```bash
uv sync
```

## Lancer l'API

```bash
uv run uvicorn app.main:app --reload
```

L'API est disponible sur http://localhost:8000.

## Endpoints

- `GET /health`
- `GET /api/v1/billionaires`

## Tests

```bash
uv run pytest
```
