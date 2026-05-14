from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import engine, SessionLocal, Base
from models import Task
from schemas import TaskCreate, TaskUpdate, TaskResponse
from crud import get_tasks, get_task, create_task, update_task, delete_task, toggle_task


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="Todo List API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/api/tasks", response_model=list[TaskResponse])
def list_tasks(
    priority: str | None = None,
    status: str | None = None,
    sort_by: str = "created_at",
    order: str = "desc",
    db: Annotated[Session, Depends(get_db)] = None,
):
    return get_tasks(db, priority=priority, status=status, sort_by=sort_by, order=order)


@app.get("/api/tasks/{task_id}", response_model=TaskResponse)
def read_task(task_id: int, db: Annotated[Session, Depends(get_db)] = None):
    task = get_task(db, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task


@app.post("/api/tasks", response_model=TaskResponse, status_code=201)
def add_task(data: TaskCreate, db: Annotated[Session, Depends(get_db)] = None):
    return create_task(db, data)


@app.put("/api/tasks/{task_id}", response_model=TaskResponse)
def edit_task(
    task_id: int,
    data: TaskUpdate,
    db: Annotated[Session, Depends(get_db)] = None,
):
    task = get_task(db, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return update_task(db, task, data)


@app.delete("/api/tasks/{task_id}", status_code=204)
def remove_task(task_id: int, db: Annotated[Session, Depends(get_db)] = None):
    task = get_task(db, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    delete_task(db, task)


@app.patch("/api/tasks/{task_id}/toggle", response_model=TaskResponse)
def toggle(task_id: int, db: Annotated[Session, Depends(get_db)] = None):
    task = get_task(db, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return toggle_task(db, task)
