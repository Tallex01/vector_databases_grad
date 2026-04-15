from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI, HTTPException
import numpy as np
from numpy.linalg import norm
from chromadb.utils import embedding_functions

app = FastAPI()

embedder = embedding_functions.DefaultEmbeddingFunction()

@app.get("/vector")
def get_embedding(string: str):
    vector = embedder([string])[0]
    return vector.tolist()

@app.get("/similarity")
def get_similarity(text1: str, text2: str):
    v1 = np.array(embedder([text1])[0], dtype=float)
    v2 = np.array(embedder([text2])[0], dtype=float)

    denominator = norm(v1) * norm(v2)

    #handling the case when denom is 0
    if denominator == 0:
        raise HTTPException(status_code=400, detail="Similarity cannot be computed for empty vectors.")

    #computing similarity
    similarity = float(np.dot(v1, v2) / denominator)
    return {"similarity": similarity, "dimensions": len(v1)}


app.mount("/", StaticFiles(directory="static", html=True), name="static")




