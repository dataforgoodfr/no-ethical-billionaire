import pytest
from sqlalchemy import create_engine
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import sessionmaker

from models.database import Base, Enterprise, Family, Origin


@pytest.fixture(scope="module")
def db_session():
    engine = create_engine("sqlite:///:memory:")
    Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine)
    session = Session()
    yield session
    session.rollback()
    session.close()


@pytest.fixture(scope="module")
def valid_family():
    valid_author = Family(
        name="Doe",
        amount="1.2",
        origin=Origin(1),
        enterprises=[
            Enterprise(name="Doe & Co", industry="IT", shares=1, family_name="Doe")
        ],
    )
    return valid_author


class TestFamily:
    def test_family_valid(self, db_session, valid_family):
        db_session.add(valid_family)
        db_session.commit()

        doe = db_session.query(Family).filter_by(name="Doe").first()
        assert doe.name == "Doe"
        assert doe.amount == 1.2
        assert doe.origin.name == Origin(1).name
        assert doe.enterprises[0].name == "Doe & Co"

        doe_co = db_session.query(Enterprise).filter_by(name="Doe & Co").first()
        assert doe_co.name == "Doe & Co"
        assert doe_co.family_name == "Doe"

    @pytest.mark.xfail(raises=IntegrityError)
    def test_family_amount_str(self, db_session):
        family = Family(name="John", amount="1.2", origin=Origin(1))
        db_session.add(family)
        try:
            db_session.commit()
        except IntegrityError:
            db_session.rollback()

    @pytest.mark.xfail(raises=IntegrityError)
    def test_family_no_origin(self, db_session):
        family = Family(
            name="John",
            amount=1.2,
        )
        db_session.add(family)
        try:
            db_session.commit()
        except IntegrityError:
            db_session.rollback()

    @pytest.mark.xfail(raises=IntegrityError)
    def test_family_no_amount(self, db_session):
        family = Family(name="John", origin=Origin(1))
        db_session.add(family)
        try:
            db_session.commit()
        except IntegrityError:
            db_session.rollback()


@pytest.fixture(scope="module")
def valid_enterprise():
    valid_enterprise = Enterprise(
        name="Doe Associated", industry="IT", shares=3.14, family_name="Doe"
    )
    return valid_enterprise


class TestEnterprise:
    def test_enterprise_valid(self, db_session, valid_enterprise):
        db_session.add(valid_enterprise)
        db_session.commit()
        acme = db_session.query(Enterprise).filter_by(name="Doe Associated").first()
        assert acme.name == "Doe Associated"
        assert acme.industry == "IT"
        assert acme.shares == 3.14
        assert acme.family_name == "Doe" == acme.family.name

    @pytest.mark.xfail(raises=IntegrityError)
    def test_enterprise_no_industry(self, db_session):
        enterprise = Enterprise(name="XYZ", shares=3.14, family_name="Doe")
        db_session.add(enterprise)
        try:
            db_session.commit()
        except IntegrityError:
            db_session.rollback()

    @pytest.mark.xfail(raises=IntegrityError)
    def test_enterprise_no_shares(self, db_session):
        enterprise = Enterprise(name="XYZ", industry="IT", family_name="Doe")
        db_session.add(enterprise)
        try:
            db_session.commit()
        except IntegrityError:
            db_session.rollback()

    @pytest.mark.xfail(raises=IntegrityError)
    def test_enterprise_no_family_name(self, db_session):
        enterprise = Enterprise(
            name="XYZ",
            industry="IT",
            shares=3.14,
        )
        db_session.add(enterprise)
        try:
            db_session.commit()
        except IntegrityError:
            db_session.rollback()
