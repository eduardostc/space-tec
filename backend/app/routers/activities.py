from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from typing import Optional

from app.database import get_db
from app.models import Activity, Profile
from app.schemas import ActivityCreate, ActivityUpdate, ActivityResponse, ActivityFeedItem
from app.auth import get_current_user
from app.routers.profiles import get_or_create_profile

router = APIRouter(prefix="/activities", tags=["Activities"])


@router.get("/feed", response_model=list[ActivityFeedItem])
async def get_public_feed(
    actor_type: Optional[str] = Query(None, description="Filtrar por tipo de ator"),
    category: Optional[str] = Query(None, description="Filtrar por categoria"),
    db: Session = Depends(get_db),
):
    """Public feed of activities ordered by most recent."""
    query = db.query(Activity).options(joinedload(Activity.author))

    if actor_type:
        query = query.join(Profile).filter(Profile.actor_type == actor_type)

    if category:
        query = query.filter(Activity.category == category)

    activities = query.order_by(Activity.created_at.desc()).limit(50).all()
    return activities


@router.get("/mine", response_model=list[ActivityResponse])
async def get_my_activities(
    user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get all activities from the authenticated user."""
    profile = get_or_create_profile(db, user)
    activities = (
        db.query(Activity)
        .filter(Activity.author_id == profile.id)
        .order_by(Activity.created_at.desc())
        .all()
    )
    return activities


@router.post("/", response_model=ActivityResponse, status_code=201)
async def create_activity(
    data: ActivityCreate,
    user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Create a new activity."""
    profile = get_or_create_profile(db, user)

    activity = Activity(
        title=data.title,
        description=data.description,
        category=data.category,
        external_link=data.external_link,
        author_id=profile.id,
    )
    db.add(activity)
    db.commit()
    db.refresh(activity)
    return activity


@router.put("/{activity_id}", response_model=ActivityResponse)
async def update_activity(
    activity_id: str,
    data: ActivityUpdate,
    user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Update an activity (only by its author)."""
    profile = get_or_create_profile(db, user)
    activity = db.query(Activity).filter(Activity.id == activity_id).first()

    if not activity:
        raise HTTPException(status_code=404, detail="Atividade não encontrada")
    if activity.author_id != profile.id:
        raise HTTPException(status_code=403, detail="Sem permissão para editar esta atividade")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(activity, field, value)

    db.commit()
    db.refresh(activity)
    return activity


@router.delete("/{activity_id}", status_code=204)
async def delete_activity(
    activity_id: str,
    user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Delete an activity (only by its author)."""
    profile = get_or_create_profile(db, user)
    activity = db.query(Activity).filter(Activity.id == activity_id).first()

    if not activity:
        raise HTTPException(status_code=404, detail="Atividade não encontrada")
    if activity.author_id != profile.id:
        raise HTTPException(status_code=403, detail="Sem permissão para excluir esta atividade")

    db.delete(activity)
    db.commit()
