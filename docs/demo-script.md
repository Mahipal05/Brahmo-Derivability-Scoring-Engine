# Demo Script

1. Open the dashboard.
2. Explain that the score is precomputed and query-time filtering uses zero LLM calls.
3. Click `Rescore All`.
4. Show obvious derivable examples: TKR, paracetamol, vital signs, DVT, sepsis.
5. Show obvious non-derivable examples: Supra protocol, Rajan, Dr. Vikram decision, budget, formulary.
6. Show edge cases: DVT prophylaxis, hand hygiene, fall risk, antibiotic review.
7. Point out safety caps for `CONSTRAINT` and `ANTI_PATTERN`.
8. Move the threshold slider:
   - `0.90`: safer, lower savings.
   - `0.70`: balanced default.
   - `0.50`: more savings, higher risk.
9. Show precision and recall in the validation matrix.
10. Score the surprise Ramaiah/Ibuprofen node live. It should be `NON_DERIVABLE`.

## Interview answers

- False positives are worse than false negatives because they remove local knowledge.
- The default threshold is conservative at `0.70`.
- Ambiguous nodes should be partial, reviewed, or included.
- Accuracy after 6 months should be measured against manually labeled doctor-reviewed nodes.
- Embeddings can be added later for ambiguous cases, but safety caps and manual overrides remain required.
