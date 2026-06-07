from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.scorer import score_node


app = FastAPI(title="BRAHMO Derivability Scorer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/score/node")
def score_single_node(node: dict) -> dict:
    return score_node(node)
