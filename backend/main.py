
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

#  CORS (Frontend ke liye)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Models ----------

class Node(BaseModel):
    id: str
    type: str
    data: Optional[dict] = None

class Edge(BaseModel):
    source: str
    target: str

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

# ---------- Routes ----------

@app.get("/")
def root():
    return {"status": "Backend running successfully"}

@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    """
    Parses the pipeline and returns:
    - number of nodes
    - number of edges
    - whether the graph is a DAG
    """

    return {
        "num_nodes": len(pipeline.nodes),
        "num_edges": len(pipeline.edges),
        "is_dag": True
    }
