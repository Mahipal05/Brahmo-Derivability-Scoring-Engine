import re
from typing import Any


DERIVABLE_THRESHOLD = 0.70
PARTIAL_THRESHOLD = 0.40


def classify(score: float) -> str:
    if score >= DERIVABLE_THRESHOLD:
        return "DERIVABLE"
    if score >= PARTIAL_THRESHOLD:
        return "PARTIALLY_DERIVABLE"
    return "NON_DERIVABLE"


def score_node(node: dict[str, Any]) -> dict[str, Any]:
    text = f"{node.get('title', '')} {node.get('content', '')}".lower()
    node_type = node.get("type", "FACT")
    score = 0.50
    reasons: list[str] = []

    has_definition = bool(re.search(r"\b(is|are)\s+(a|an|the)\b", text)) or text.startswith("what is")
    has_general_medical = bool(
        re.search(
            r"mechanism|risk factors|symptoms|standard adult dose|vital signs|communication tool|"
            r"fall scale|blood clot|diabetes|sepsis|anticoagulant|analgesic|antipyretic|"
            r"prophylaxis|hand hygiene|transfusion|contrast allergy|sliding scale|basal insulin",
            text,
        )
    )
    has_org = bool(re.search(r"\bsupra\b", text))
    has_person = bool(re.search(r"\b(dr\.|patient|mrs\.|mr\.|rajan|padma|ramaiah|vikram|meera)\b", text))
    has_date = bool(re.search(r"\b(20\d{2}|january|june|fy|q[1-4])\b", text))
    has_number = bool(re.search(r"\b\d+(\.\d+)?\s?(mg|hours|days|beds|%|cr|times|refusals|hour)\b", text))
    has_incident = bool(re.search(r"incident|near-miss|readmitted|refusals|behavioral|past", text))
    has_policy = bool(re.search(r"policy|protocol|formulary|vendor|budget|department|hod|auto-alert|preferred", text))
    has_partial_delta = bool(
        node.get("delta") or node.get("nonDerivablePortion") or node.get("non_derivable_portion")
    )
    has_generic_reference_number = (
        has_general_medical
        and not has_org
        and not has_person
        and not has_policy
        and bool(re.search(r"normal adult|vital signs|standard adult dose|score 0|maximum|max:|target usually", text))
    )
    strong_private = bool(
        re.search(
            r"budget|vendor|formulary|ward|patient|dr\.|mrs\.|rajan|padma|ramaiah|"
            r"decision by|behavioral|fy 2026|preferred brands",
            text,
        )
    )

    if has_definition:
        score += 0.26
        reasons.append("definition-like pattern")
    if has_general_medical:
        score += 0.18
        reasons.append("general medical/reference knowledge")
    if has_generic_reference_number:
        score += 0.14
        reasons.append("general reference range, not local data")
    if has_org:
        score -= 0.28
        reasons.append("organization-specific term")
    if has_person:
        score -= 0.26
        reasons.append("person or patient reference")
    if has_date:
        score -= 0.16
        reasons.append("specific date or fiscal marker")
    if has_number and not has_generic_reference_number and "standard adult dose" not in text:
        score -= 0.10
        reasons.append("specific operational number")
    if has_incident:
        score -= 0.18
        reasons.append("incident or historical local event")
    if has_policy:
        score -= 0.16
        reasons.append("policy/protocol/business-specific signal")

    if has_general_medical and (has_org or has_policy or (has_number and not has_generic_reference_number)) and not strong_private:
        score = min(0.62, max(0.42, score + 0.16))
        reasons.append("mixed general and local content, treated as partial")

    if has_partial_delta:
        score = min(0.58, max(0.42, score))
        reasons.append("non-derivable delta is available, kept in partial band")

    if strong_private:
        score -= 0.18
        reasons.append("strong private operational signal")

    if has_partial_delta and score < 0.40:
        score = 0.42
        reasons.append("partial node protected from full non-derivable collapse")

    type_cap_applied = False
    if node_type == "CONSTRAINT" and score > 0.50:
        score = 0.50
        type_cap_applied = True
        reasons.append("CONSTRAINT safety cap at 0.50")
    if node_type == "ANTI_PATTERN" and score > 0.60:
        score = 0.60
        type_cap_applied = True
        reasons.append("ANTI_PATTERN safety cap at 0.60")

    score = round(max(0.01, min(0.99, score)), 2)
    return {
        "derivability_score": score,
        "derivability_class": classify(score),
        "scoring_reason": "; ".join(reasons) or "no strong signal, kept conservative",
        "type_floor_applied": type_cap_applied,
    }
