from typing import List
from typing import Optional
import enum
from sqlalchemy import ForeignKey
from sqlalchemy import Enum, UUID
from sqlalchemy.orm import DeclarativeBase
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

class Base(DeclarativeBase):
    pass

class Origin(enum.Enum):
    inherited = 1
    self_made = 2

class Family(Base):
    __tablename__ = "family"
    name: Mapped[str] = mapped_column(primary_key=True)
    amount: Mapped[float]
    origin: Mapped[Origin] = mapped_column(Enum(Origin))

class Enterprise(Base):
    __tablename__ = "enterprise"
    name: Mapped[str] = mapped_column(primary_key=True)
    industry: Mapped[str]
    shares: Mapped[float]
    family = mapped_column(ForeignKey("family.name"))

# Je ne sais pas si le name est unique => ajout d'un id
# Optional
#   Beaucoup d'Optional dans les classes suivantes 
#   Pas assez de données pour savoir ce qui est vraiment optionel
#   Cela permet de ne pas bloquer un init de table à partir d'une source en construction
# TODO revoir cette table quand on aura un peu de data disponible
class Goods(Base):
    __tablename__ = "goods"
    id: Mapped[UUID] = mapped_column(primary_key=True)
    name: Mapped[str]
    family: Mapped[str] = mapped_column(ForeignKey("family.name"))
    entreprise: Mapped[Optional[str]] = mapped_column(ForeignKey("enterprise.name"))
    type: Mapped[Optional[str]]
    industry: Mapped[Optional[str]]
    location: Mapped[Optional[str]]
    effects: Mapped[Optional[str]]

# TODO revoir cette table quand on aura un peu de data disponible
class Impacts(Base):
    __tablename__ = "impacts"
    name: Mapped[str] = mapped_column(primary_key=True)
    entreprise: Mapped[Optional[str]] = mapped_column(ForeignKey("enterprise.name"))
    good: Mapped[UUID] = mapped_column(ForeignKey("good.id"))
    type: Mapped[Optional[str]]
    criteria: Mapped[Optional[str]]
    sub_criteria: Mapped[Optional[str]]
    indicator: Mapped[Optional[str]]