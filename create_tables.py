from app.models.database import Base, engine
from app.models import mood

# Create all tables in the database
Base.metadata.create_all(bind=engine)
print("✅ Tables created successfully!")
