from sqlalchemy import Column, String, Text, DateTime, ForeignKey, Enum as SQLEnum
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
import uuid
import enum

from app.database import Base


class ActorType(str, enum.Enum):
    EMPRESA = "Empresa/Indústria"
    UNIVERSIDADE = "Universidade/Academia"
    GOVERNO = "Governo/Setor Público"
    REPRESENTACAO = "Representação/Associação"
    PESQUISADOR = "Pesquisador"
    CIDADAO = "Cidadão"


class ActivityCategory(str, enum.Enum):
    EVENTO = "Evento"
    PESQUISA = "Pesquisa"
    PROJETO = "Projeto Produtivo"
    EDUCACAO = "Educação"


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    username = Column(String, unique=True, nullable=False, index=True)  # CPF from preferred_username
    display_name = Column(String, nullable=False, default="Usuário")
    actor_type = Column(String, nullable=True)
    organization = Column(String, nullable=True)
    bio = Column(Text, nullable=True)
    website = Column(String, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    activities = relationship("Activity", back_populates="author", cascade="all, delete-orphan")


class Activity(Base):
    __tablename__ = "activities"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String, nullable=False)
    external_link = Column(String, nullable=True)
    author_id = Column(String, ForeignKey("profiles.id"), nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    author = relationship("Profile", back_populates="activities")
