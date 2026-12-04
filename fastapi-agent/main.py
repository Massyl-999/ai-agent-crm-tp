from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Library CRM - Agent Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.post("/counter/increment")
def increment_counter():
    return {
        "action": "increment",
        "delta": 1,
        "message": "Le compteur doit augmenter de 1.",
    }


@app.post("/counter/decrement")
def decrement_counter():
    return {
        "action": "decrement",
        "delta": -1,
        "message": "Le compteur doit diminuer de 1.",
    }