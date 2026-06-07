import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parents[1]))

from app.scorer import score_node


def test_definition_scores_high():
    node = {
        "type": "FACT",
        "title": "What is Deep Vein Thrombosis",
        "content": "Deep vein thrombosis is a blood clot in a deep vein, usually in the legs.",
    }

    result = score_node(node)

    assert result["derivability_score"] >= 0.70
    assert result["derivability_class"] == "DERIVABLE"


def test_patient_specific_node_scores_low():
    node = {
        "type": "FACT",
        "title": "Patient Ramaiah Ibuprofen Requests",
        "content": "Patient Ramaiah's son requested Ibuprofen 8 times due to cardiac stent history.",
    }

    result = score_node(node)

    assert result["derivability_score"] < 0.30
    assert result["derivability_class"] == "NON_DERIVABLE"


def test_constraint_cap_protects_safety_content():
    node = {
        "type": "CONSTRAINT",
        "title": "Hand Hygiene 5-Moment Compliance",
        "content": "WHO 5-moment hand hygiene compliance mandatory.",
    }

    result = score_node(node)

    assert result["derivability_score"] <= 0.50
    assert result["type_floor_applied"] is True
