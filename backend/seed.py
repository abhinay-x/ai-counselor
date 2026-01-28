from sqlalchemy.orm import Session

from .database import SessionLocal, engine
from .dummy_data import universities
from .models import University, Base

def seed_db():
    Base.metadata.create_all(bind=engine)
    db: Session = SessionLocal()

    try:
        for uni in universities:
            db_uni = db.query(University).filter(University.name == uni["name"]).first()
            if not db_uni:
                new_uni = University(
                    name=uni["name"],
                    country=uni["country"],
                    avg_cost=uni["avg_cost"],
                    min_gpa=uni["min_gpa"],
                    difficulty=uni["difficulty"]
                )
                db.add(new_uni)
        db.commit()
        print("Database seeded successfully!")
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
