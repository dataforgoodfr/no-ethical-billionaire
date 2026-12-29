from app.api.schemas.billionaires import (
    AttributionMode,
    Billionaire,
    BillionairesResponse,
    Company,
    Impact,
    ImpactStatus,
    Pillar,
    Priority,
    ProofLevel,
    Source,
    WealthOrigin,
)


def test_billionaires_response_serializes_camel_case_payload():
    source = Source(
        id=1,
        title="Challenges — Les 500 plus grandes fortunes de France",
        url="https://www.challenges.fr/classements/fortune/",
        published_at="2026-07-01",
        proof_level=ProofLevel.A,
    )
    response = BillionairesResponse(
        billionaires=[
            Billionaire(
                id=1,
                slug="francoise-bettencourt-meyers",
                name="Françoise Bettencourt Meyers",
                net_worth=102_789_520_000,
                wealth_origin=WealthOrigin.INHERITED,
                birth_date="1953-07-10",
                sources=[source],
                companies=[
                    Company(
                        id=10,
                        name="L'Oréal",
                        legal_entity_identifier="529900JI1GG6F7RKVI53",
                        capital_share_percentage=34.79,
                        sources=[source],
                    )
                ],
                impacts=[
                    Impact(
                        id=201,
                        pillar=Pillar(id=1, slug="taxation", label="Fiscalité"),
                        name="Contribution à l'impôt sur le revenu",
                        criterion="Impôt sur le revenu",
                        priority=Priority.ORANGE,
                        status=ImpactStatus.CONFIRMED,
                        attribution_mode=AttributionMode.CONTROL,
                        proof_level=ProofLevel.B,
                        sources=[source],
                    )
                ],
            )
        ]
    )

    payload = response.model_dump(mode="json", by_alias=True)
    billionaire = payload["billionaires"][0]

    assert billionaire["netWorth"] == 102_789_520_000
    assert billionaire["wealthOrigin"] == "inherited"
    assert billionaire["birthDate"] == "1953-07-10"
    assert billionaire["sources"][0]["proofLevel"] == "A"
    assert (
        billionaire["companies"][0]["legalEntityIdentifier"] == "529900JI1GG6F7RKVI53"
    )
    assert billionaire["companies"][0]["capitalSharePercentage"] == 34.79
    assert billionaire["impacts"][0]["pillar"] == {
        "id": 1,
        "slug": "taxation",
        "label": "Fiscalité",
    }
