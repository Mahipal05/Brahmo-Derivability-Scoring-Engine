# Scoring Rubric

| Signal | Effect |
|---|---:|
| Definition-like phrasing | raises score |
| General medical/reference phrase | raises score |
| Organization name | lowers score |
| Patient or doctor name | lowers score |
| Date or fiscal marker | lowers score |
| Operational number | lowers score |
| Incident or past case | lowers score |
| Policy, protocol, vendor, budget, formulary | lowers score |
| `CONSTRAINT` type | caps score at `0.50` |
| `ANTI_PATTERN` type | caps score at `0.60` |

Classification:

| Score | Class | Action |
|---:|---|---|
| `>= 0.70` | `DERIVABLE` | Exclude |
| `0.40-0.69` | `PARTIALLY_DERIVABLE` | Include delta only |
| `< 0.40` | `NON_DERIVABLE` | Include full content |
