import os

from ag_ui_langgraph import LangGraphAgent, add_langgraph_fastapi_endpoint
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from langchain_core.messages import AIMessage, SystemMessage
from langgraph.graph import END, START, MessagesState, StateGraph
from litellm import acompletion
from langgraph.checkpoint.memory import MemorySaver

load_dotenv()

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


def message_to_litellm(message):
    role_mapping = {
        "human": "user",
        "ai": "assistant",
        "system": "system",
    }

    return {
        "role": role_mapping.get(message.type, "user"),
        "content": message.content,
    }


async def llm_node(state: MessagesState):
    messages = [
        SystemMessage(
            content=(
                "Tu es l'assistant IA de Library CRM. "
                "Réponds clairement et en français. "
                "Pour le moment, tu réponds seulement aux questions."
            )
        ),
        *state["messages"],
    ]

    response = await acompletion(
        model=os.getenv("LLM_MODEL", "groq/qwen/qwen3.8-27b"),
        messages=[message_to_litellm(message) for message in messages],
    )

    answer = response.choices[0].message.content or "Je n'ai pas de réponse."
    return {"messages": [AIMessage(content=answer)]}


workflow = StateGraph(MessagesState)
workflow.add_node("llm", llm_node)
workflow.add_edge(START, "llm")
workflow.add_edge("llm", END)
graph = workflow.compile(checkpointer=MemorySaver())

agent = LangGraphAgent(
    name="library_agent",
    description="Assistant IA de la bibliothèque.",
    graph=graph,
)

add_langgraph_fastapi_endpoint(app, agent, path="/agent")