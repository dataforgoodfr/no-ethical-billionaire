from app.api.schemas.base import ApiModel


class Sample(ApiModel):
    sample_value: str


def test_api_model_serializes_camel_case_and_accepts_field_name():
    sample = Sample(sample_value="value")

    assert sample.model_dump(by_alias=True) == {"sampleValue": "value"}
    assert Sample(sampleValue="value").sample_value == "value"
