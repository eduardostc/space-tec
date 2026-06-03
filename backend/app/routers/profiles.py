from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Profile
from app.schemas import ProfileResponse, ProfileUpdate
from app.auth import get_current_user

router = APIRouter(prefix="/profiles", tags=["Profiles"])


def get_or_create_profile(db: Session, user: dict) -> Profile:
    """Get existing profile or create a new one based on Keycloak username (CPF)."""
    profile = db.query(Profile).filter(Profile.username == user["username"]).first()
    if not profile:
        profile = Profile(
            username=user["username"],
            display_name=user.get("name", "Usuário"),
        )
        db.add(profile)
        db.commit()
        db.refresh(profile)
    return profile


@router.get("/me", response_model=ProfileResponse)
async def get_my_profile(
    user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get the authenticated user's profile."""
    profile = get_or_create_profile(db, user)
    return profile


@router.put("/me", response_model=ProfileResponse)
async def update_my_profile(
    data: ProfileUpdate,
    user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Update the authenticated user's profile."""
    profile = get_or_create_profile(db, user)

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(profile, field, value)

    db.commit()
    db.refresh(profile)
    return profile


@router.get("/{profile_id}", response_model=ProfileResponse)
async def get_profile(profile_id: str, db: Session = Depends(get_db)):
    """Get a public profile by ID."""
    profile = db.query(Profile).filter(Profile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Perfil não encontrado")
    return profile
