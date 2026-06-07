# Architecture

The system precomputes a derivability score for each knowledge node. At query time, the rules engine performs only a column comparison against the configured threshold.

## Why no query-time LLM

Calling an LLM to ask whether a node is derivable adds cost, latency, and nondeterminism. This assessment expects the rules layer to stay deterministic.

## Scoring lifecycle

1. Node is created or updated.
2. The scorer computes `derivability_score`, `derivability_class`, and `scoring_reason`.
3. The score is stored in the database.
4. Query-time filtering uses:

```text
score >= threshold -> exclude
partial node below threshold -> include non_derivable_portion
otherwise -> include full node
```

## Heuristic signals

Positive derivability signals:

- Definition-like phrasing.
- General medical/reference patterns.
- Textbook terms such as mechanism, risk factors, symptoms, or standard adult dose.

Negative derivability signals:

- Organization name.
- Patient or doctor names.
- Dates, fiscal markers, and counts.
- Incidents, policy, protocol, formulary, budget, vendor, and ward references.

## Safety caps

Higher scores mean more likely to exclude, so safety node types are capped:

- `CONSTRAINT`: max score `0.50`
- `ANTI_PATTERN`: max score `0.60`

This prevents general-sounding safety content from being fully excluded.

## Validation

The validation matrix treats `DERIVABLE` as the positive class because those are excluded. False positives are the critical failure mode: they exclude knowledge that should have stayed in context.

Monthly calibration should compare algorithmic labels against manually reviewed doctor labels and track precision, recall, and false-positive rate.
