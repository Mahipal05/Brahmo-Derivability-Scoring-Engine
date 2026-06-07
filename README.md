# BRAHMO Derivability Scorer

Full-stack assessment starter for scoring knowledge without query-time LLM calls.

The current runnable demo is dependency-free: open or serve `frontend/index.html`. It includes all 30 assessment nodes, the scoring algorithm, threshold slider, validation matrix, token savings summary, and surprise-node tester.

## Run locally

```powershell
cd frontend
python -m http.server 5173 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:5173
```

## Optional backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend health:

```text
http://127.0.0.1:8000/health
```

## Run backend tests

From the project root:

```powershell
python -B -m pytest backend\tests -p no:cacheprovider
```

From inside the `backend` folder:

```powershell
python -B -m pytest
```

Do not run `python -B -m pytest backend\tests` while already inside `backend`; that looks for `backend\backend\tests`.

## What the demo proves

- `DERIVABLE` nodes can be excluded to save tokens.
- `PARTIALLY_DERIVABLE` nodes include only their local delta.
- `NON_DERIVABLE` nodes stay fully included.
- `CONSTRAINT` and `ANTI_PATTERN` nodes are protected by safety caps.
- False positives are surfaced in the validation matrix.
- A threshold slider shows savings versus safety tradeoff.

## Project layout

```text
backend/      FastAPI scorer scaffold
frontend/     Runnable static dashboard
supabase/     Database schema starter
docs/         Architecture, rubric, and demo script
```

## Submission checklist

- Show all 30 nodes.
- Show score, class, action, expected label, and reason.
- Show token savings.
- Show validation matrix with precision and recall.
- Show type safety caps.
- Score a surprise node live.
- Explain that no LLM is used at query time.
