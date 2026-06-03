from pydantic import BaseModel
from typing import Optional
from datetime import datetime


# --- Profile Schemas ---
class ProfileBase(BaseModel):
    display_name: Optional[str] = None
    actor_type: Optional[str] = None
    organization: Optional[str] = None
    bio: Optional[str] = None
    website: Optional[str] = None


class ProfileCreate(ProfileBase):
    pass


class ProfileUpdate(ProfileBase):
    pass


class ProfileResponse(ProfileBase):
    id: str
    username: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# --- Activity Schemas ---
class ActivityBase(BaseModel):
    title: str
    description: str
    category: str
    external_link: Optional[str] = None


class ActivityCreate(ActivityBase):
    pass


class ActivityUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    external_link: Optional[str] = None


class ActivityResponse(ActivityBase):
    id: str
    author_id: str
    created_at: datetime
    updated_at: datetime
    author: Optional[ProfileResponse] = None

    class Config:
        from_attributes = True


# --- Public Feed ---
class ActivityFeedItem(BaseModel):
    id: str
    title: str
    description: str
    category: str
    external_link: Optional[str] = None
    created_at: datetime
    author: ProfileResponse

    class Config:
        from_attributes = True
