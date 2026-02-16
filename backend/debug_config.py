from app.core.config import settings
import os

print(f"POSTGRES_SERVER from Settings: '{settings.POSTGRES_SERVER}'")
print(f"POSTGRES_USER from Settings: '{settings.POSTGRES_USER}'")
print(f"SQLALCHEMY_DATABASE_URI: '{settings.SQLALCHEMY_DATABASE_URI}'")

# Check raw env var
print(f"Raw os.environ POSTGRES_SERVER: '{os.environ.get('POSTGRES_SERVER')}'")
