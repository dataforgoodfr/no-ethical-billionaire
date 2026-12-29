from fastapi import FastAPI

app = FastAPI(
    title="No Ethical Billionaire API",
    description="API du projet No Ethical Billionaire",
    version="0.1.0",
)


@app.get("/health", tags=["health"])
def health() -> dict[str, str]:
    return {"status": "ok"}
