import os

from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()


def connectionDB():
    MONGODB_URI = os.getenv("MONGODB_URI")

    client = MongoClient(MONGODB_URI)

    for db_name in client.list_database_names():
        print(db_name)


connectionDB()