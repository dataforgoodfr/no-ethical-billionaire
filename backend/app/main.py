from fastapi import FastAPI

from app.api.schemas.billionaires import BillionairesResponse
from app.fake_data import FAKE_BILLIONAIRES

app = FastAPI(
    title="No Ethical Billionaire API",
    description="API du projet No Ethical Billionaire",
    version="0.1.0",
)


@app.get(
    "/health",
    tags=["health"],
    summary="Health endpoint",
    operation_id="get_health",
    response_model=None,
    responses={
        200: {
            "description": "Service is healthy",
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["status"],
                        "properties": {
                            "status": {"type": "string", "enum": ["ok"]},
                        },
                    },
                    "example": {"status": "ok"},
                }
            },
        }
    },
)
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get(
    "/api/v1/billionaires",
    tags=["billionaires"],
    summary="List all billionaires and their data",
    description="Returns all billionaires with their companies and impacts, sorted by descending worth.",
    operation_id="get_api_v1_billionaires",
)
def list_billionaires() -> BillionairesResponse:
    sorted_billionaires = sorted(
        FAKE_BILLIONAIRES,
        key=lambda billionaire: billionaire.net_worth,
        reverse=True,
    )
    return BillionairesResponse(billionaires=sorted_billionaires)
