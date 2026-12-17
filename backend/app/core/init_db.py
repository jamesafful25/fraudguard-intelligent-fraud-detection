
from backend.app.core.database import Base, engine
from backend.app.models import Transaction, TransactionPrediction


def create_database_tables():
    """
    Create all database tables defined by registered SQLAlchemy models.
    """
    Base.metadata.create_all(bind=engine)

    print("FraudGuard database tables created successfully.")


if __name__ == "__main__":
    create_database_tables()