from sqlalchemy.orm import Session
from sqlalchemy import asc, desc, case

from models import Task
from schemas import TaskCreate, TaskUpdate


PRIORITY_ORDER = {"high": 0, "medium": 1, "low": 2}


def get_tasks(
    db: Session,
    priority: str | None = None,
    status: str | None = None,
    sort_by: str = "created_at",
    order: str = "desc",
) -> list[Task]:
    query = db.query(Task)

    if priority:
        query = query.filter(Task.priority == priority)
    if status == "completed":
        query = query.filter(Task.completed.is_(True))
    elif status == "active":
        query = query.filter(Task.completed.is_(False))

    if sort_by == "priority":
        priority_case = case(PRIORITY_ORDER, value=Task.priority)
        col = priority_case
    elif sort_by == "due_date":
        col = Task.due_date
    else:
        col = Task.created_at

    sort_fn = desc if order == "desc" else asc
    query = query.order_by(sort_fn(col))
    return query.all()


def get_task(db: Session, task_id: int) -> Task | None:
    return db.query(Task).filter(Task.id == task_id).first()


def create_task(db: Session, data: TaskCreate) -> Task:
    task = Task(**data.model_dump())
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


def update_task(db: Session, task: Task, data: TaskUpdate) -> Task:
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(task, key, value)
    db.commit()
    db.refresh(task)
    return task


def delete_task(db: Session, task: Task) -> None:
    db.delete(task)
    db.commit()


def toggle_task(db: Session, task: Task) -> Task:
    task.completed = not task.completed
    db.commit()
    db.refresh(task)
    return task
