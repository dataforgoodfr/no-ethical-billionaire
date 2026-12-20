import enum

from sqlalchemy import Enum, ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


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
    family_name = mapped_column(ForeignKey("family.name"))


# Optional
#   Beaucoup d'Optional dans les classes suivantes
#   Pas assez de données pour savoir ce qui est vraiment optionel
#   Cela permet de ne pas bloquer un init de table à partir d'une source en construction
# TODO revoir cette table quand on aura un peu de data disponible
class Good(Base):
    __tablename__ = "good"
    name: Mapped[str] = mapped_column(primary_key=True)
    family_name: Mapped[str | None] = mapped_column(ForeignKey("family.name"))
    entreprise_name: Mapped[str | None] = mapped_column(ForeignKey("enterprise.name"))
    type: Mapped[str | None]
    industry: Mapped[str | None]
    location: Mapped[str | None]
    effects: Mapped[str | None]


# TODO revoir cette table quand on aura un peu de data disponible
class Impact(Base):
    __tablename__ = "impact"
    name: Mapped[str] = mapped_column(primary_key=True)
    entreprise: Mapped[str | None] = mapped_column(ForeignKey("enterprise.name"))
    good_name: Mapped[str | None] = mapped_column(ForeignKey("good.name"))
    type: Mapped[str | None]
    criteria: Mapped[str | None]
    sub_criteria: Mapped[str | None]
    indicator: Mapped[str | None]
