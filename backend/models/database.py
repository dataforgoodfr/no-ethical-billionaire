import enum
from typing import Optional

from sqlalchemy import Enum, ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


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
    enterprises: Mapped[list["Enterprise"] | None] = relationship(
        back_populates="family"
    )
    goods: Mapped[list["Good"] | None] = relationship(back_populates="family")


class Enterprise(Base):
    __tablename__ = "enterprise"
    name: Mapped[str] = mapped_column(primary_key=True)
    industry: Mapped[str]
    shares: Mapped[float]
    family_name: Mapped[str] = mapped_column(ForeignKey("family.name"))
    family: Mapped["Family"] = relationship(back_populates="enterprises")
    goods: Mapped[list["Good"] | None] = relationship(back_populates="enterprise")
    impacts: Mapped[list["Impact"] | None] = relationship(back_populates="enterprise")


# Optional
#   Beaucoup d'Optional dans les classes suivantes
#   Pas assez de données pour savoir ce qui est vraiment optionel
#   Cela permet de ne pas bloquer un init de table à partir d'une source en construction
# TODO revoir cette table quand on aura un peu de data disponible
class Good(Base):
    __tablename__ = "good"
    name: Mapped[str] = mapped_column(primary_key=True)
    family_name: Mapped[str | None] = mapped_column(ForeignKey("family.name"))
    enterprise_name: Mapped[str | None] = mapped_column(ForeignKey("enterprise.name"))
    type: Mapped[str | None]
    industry: Mapped[str | None]
    location: Mapped[str | None]
    effects: Mapped[str | None]
    enterprise: Mapped[Optional["Enterprise"]] = relationship(back_populates="goods")
    family: Mapped[Optional["Family"]] = relationship(back_populates="goods")
    impacts: Mapped[list["Impact"] | None] = relationship(back_populates="good")


# TODO revoir cette table quand on aura un peu de data disponible
class Impact(Base):
    __tablename__ = "impact"
    name: Mapped[str] = mapped_column(primary_key=True)
    enterprise_name: Mapped[str | None] = mapped_column(ForeignKey("enterprise.name"))
    good_name: Mapped[str | None] = mapped_column(ForeignKey("good.name"))
    type: Mapped[str | None]
    criteria: Mapped[str | None]
    sub_criteria: Mapped[str | None]
    indicator: Mapped[str | None]
    enterprise: Mapped[Optional["Enterprise"]] = relationship(back_populates="impacts")
    good: Mapped[Optional["Good"]] = relationship(back_populates="impacts")
