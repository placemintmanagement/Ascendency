import asyncio
import os

from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv("/app/backend/.env")


async def main():
    client = AsyncIOMotorClient(os.environ["MONGO_URL"])
    db = client[os.environ["DB_NAME"]]
    res = await db.leaderboard.delete_many(
        {"$or": [{"agent_name": {"$regex": "^TEST_"}},
                 {"agent_name": "Unknown Agent"},
                 {"wpm": {"$gt": 300}},
                 {"wpm": {"$lt": 0}},
                 {"accuracy": {"$gt": 100}}]}
    )
    print("deleted", res.deleted_count)
    remaining = await db.leaderboard.count_documents({})
    print("remaining", remaining)
    client.close()


asyncio.run(main())
