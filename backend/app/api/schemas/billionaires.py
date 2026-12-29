from __future__ import annotations

from enum import StrEnum

from pydantic import Field

from app.api.schemas.base import ApiModel


class WealthOrigin(StrEnum):
    INHERITED = "inherited"
    SELF_MADE = "self_made"


class ProofLevel(StrEnum):
    A = "A"
    B = "B"
    C = "C"


class Priority(StrEnum):
    GREEN = "green"
    ORANGE = "orange"
    RED = "red"


class ImpactStatus(StrEnum):
    CONFIRMED = "confirmed"
    ALLEGED = "alleged"
    ONGOING = "ongoing"
    RESOLVED = "resolved"


class AttributionMode(StrEnum):
    CONTROL = "control"
    PRO_RATA = "pro_rata"


class BillionairesResponse(ApiModel):
    billionaires: list[Billionaire]


class Billionaire(ApiModel):
    id: int
    slug: str
    name: str
    subtitle: str = ""
    net_worth: int = Field(description="Estimated net worth in euros")
    wealth_origin: WealthOrigin | None = None
    sector: str = ""
    birth_date: str = ""
    bio: str = ""
    image_url: str = Field(default="", title="Image URL")
    wikidata_id: str = ""
    source_updated_at: str = ""
    verified: bool = False
    sources: list[Source] = Field(default_factory=list)
    companies: list[Company] = Field(default_factory=list)
    impacts: list[Impact] = Field(default_factory=list)


class Source(ApiModel):
    id: int
    title: str
    url: str = Field(title="URL")
    archive_url: str = Field(default="", title="Archive URL")
    published_at: str = ""
    consulted_at: str = ""
    proof_level: ProofLevel | None = None


class Company(ApiModel):
    id: int
    name: str
    logo_url: str = Field(default="", title="Logo URL")
    siren: str = Field(
        default="",
        description="French 9-digit SIREN company identifier",
    )
    legal_entity_identifier: str = Field(
        default="",
        description="ISO 17442 20-character Legal Entity Identifier (LEI)",
    )
    country: str = Field(
        default="",
        description="ISO 3166-1 alpha-2 country code",
    )
    sector: str = ""
    company_type: str = ""
    is_listed: bool = False
    revenue: int | None = Field(
        default=None,
        description="Annual revenue in euros",
    )
    capital_share_percentage: float | None = None
    voting_rights_percentage: float | None = None
    ownership_reference_date: str = ""
    parent_company_id: int | None = None
    sources: list[Source] = Field(default_factory=list)


class Impact(ApiModel):
    id: int
    pillar: Pillar
    name: str
    criterion: str
    sub_criterion: str = ""
    indicator: str = ""
    priority: Priority
    year: int | None = None
    status: ImpactStatus | None = None
    attribution_mode: AttributionMode | None = None
    proof_level: ProofLevel | None = None
    source_date: str = ""
    verified: bool = False
    comment: str = ""
    company_id: int | None = None
    sources: list[Source] = Field(default_factory=list)


class Pillar(ApiModel):
    id: int
    slug: str
    label: str
