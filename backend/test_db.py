import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv(".env", override=True)

DATABASE_URL = (
    f"postgresql+psycopg2://{os.getenv('DB_USER')}:"
    f"{os.getenv('DB_PASSWORD')}@"
    f"{os.getenv('DB_HOST')}:"
    f"{os.getenv('DB_PORT')}/"
    f"{os.getenv('DB_NAME')}"
)

try:
    engine = create_engine(DATABASE_URL)

    with engine.connect() as connection:
        result = connection.execute(text("SELECT version();"))
        print("PostgreSQL Connected Successfully!")
        print(result.fetchone()[0])

except Exception as e:
    print("Database Connection Failed!")
    print(e)
