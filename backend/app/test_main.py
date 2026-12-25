from pathlib import Path

import yaml
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_openapi_metadata():
    response = client.get("/openapi.json")

    assert response.status_code == 200
    info = response.json()["info"]
    assert info["title"] == "No Ethical Billionaire API"
    assert info["version"] == "0.1.0"


def test_openapi_spec_matches_app():
    spec_path = Path(__file__).resolve().parent.parent / "openapi.yaml"
    committed_spec = yaml.safe_load(spec_path.read_text(encoding="utf-8"))

    assert committed_spec == app.openapi()


def test_list_billionaires_returns_sorted_camel_case_payload():
    response = client.get("/api/v1/billionaires")

    assert response.status_code == 200
    payload = response.json()
    assert list(payload.keys()) == ["billionaires"]

    billionaires = payload["billionaires"]
    assert len(billionaires) > 0

    net_worths = [item["netWorth"] for item in billionaires]
    assert all(isinstance(value, int) for value in net_worths)
    assert net_worths == sorted(net_worths, reverse=True)

    first = billionaires[0]
    assert "rank" not in first
    assert "assets" not in first
    assert "wealthOrigin" in first
    assert "birthDate" in first
    assert "legalEntityIdentifier" in first["companies"][0]

    impacts = [impact for item in billionaires for impact in item["impacts"]]
    assert len(impacts) > 0
    assert {"id", "slug", "label"} <= set(impacts[0]["pillar"].keys())
