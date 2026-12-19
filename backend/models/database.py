from typing import Optional
import enum
from sqlalchemy import ForeignKey
from sqlalchemy import Enum
from sqlalchemy.orm import DeclarativeBase, backref, relationship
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
    enterprises = relationship("Enterprise", backref=backref("family"))
    goods = relationship("Good", backref=backref("family"))

class Enterprise(Base):
    __tablename__ = "enterprise"
    name: Mapped[str] = mapped_column(primary_key=True)
    industry: Mapped[str]
    shares: Mapped[float]
    family = mapped_column(ForeignKey("family.name"))
    goods = relationship("Good", backref=backref("enterprise"))
    impacts = relationship("Impact", backref=backref("enterprise"))

# Optional
#   Beaucoup d'Optional dans les classes suivantes 
#   Pas assez de données pour savoir ce qui est vraiment optionel
#   Cela permet de ne pas bloquer un init de table à partir d'une source en construction
# TODO revoir cette table quand on aura un peu de data disponible
class Good(Base):
    __tablename__ = "good"
    name: Mapped[str] = mapped_column(primary_key=True)
    family: Mapped[str] = mapped_column(ForeignKey("family.name"))
    entreprise: Mapped[Optional[str]] = mapped_column(ForeignKey("enterprise.name"))
    type: Mapped[Optional[str]]
    industry: Mapped[Optional[str]]
    location: Mapped[Optional[str]]
    effects: Mapped[Optional[str]]
    impacts = relationship("Impact", backref=backref("good"))

# TODO revoir cette table quand on aura un peu de data disponible
class Impact(Base):
    __tablename__ = "impact"
    name: Mapped[str] = mapped_column(primary_key=True)
    entreprise: Mapped[Optional[str]] = mapped_column(ForeignKey("enterprise.name"))
    good: Mapped[str] = mapped_column(ForeignKey("good.name"))
    type: Mapped[Optional[str]]
    criteria: Mapped[Optional[str]]
    sub_criteria: Mapped[Optional[str]]
    indicator: Mapped[Optional[str]]