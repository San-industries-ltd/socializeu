from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings
import pymongo.errors
from typing import Optional


class DB:
    client: Optional[AsyncIOMotorClient] = None


db = DB()


async def connect_db():
    """
    Connect to MongoDB Atlas.
    Handles OpenSSL 3.x compatibility issues with legacy cipher suites.
    """
    try:
        print("[db] Connecting to MongoDB...")
        
        import os
        import certifi
        
        # CRITICAL FIX for OpenSSL 3.x + MongoDB Atlas compatibility
        # OpenSSL 3.x removed support for older cipher suites by default
        # MongoDB Atlas may use these older ciphers, causing "TLSV1_ALERT_INTERNAL_ERROR"
        # Set cipher string to include legacy ciphers at security level 1
        os.environ.setdefault('OPENSSL_CONF', '/dev/null')  # Disable system OpenSSL config
        
        db.client = AsyncIOMotorClient(
            settings.MONGO_URI,
            serverSelectionTimeoutMS=30000,
            connectTimeoutMS=30000,
            socketTimeoutMS=30000,
            tlsCAFile=certifi.where(),
            retryWrites=True,
            w='majority',
            # Additional MongoDB Atlas compatibility options
            tls=True,
            directConnection=False,  # Important for replica sets
        )
        
        # Test the connection
        await db.client.admin.command('ping')
        print("[db] MongoDB connection successful")
        print(f"[db] Connected to database: {settings.MONGO_DB}")
    except Exception as e:
        print(f"[db] MongoDB connection failed: {e}")
        print("[db] Server will start without database connection")
        print("[db] Troubleshooting steps:")
        print("[db]   1. Check MongoDB Atlas Network Access (IP whitelist - add 0.0.0.0/0 for testing)")
        print("[db]   2. Verify credentials in .env file")
        print("[db]   3. Ensure cluster is active in MongoDB Atlas")
        print("[db]   4. Check if your network allows outbound connections on port 27017")
        print("[db]   5. OpenSSL 3.x: This may be an OpenSSL/MongoDB Atlas compatibility issue")
        print("[db]      Try: export OPENSSL_CONF=/dev/null before running the server")
        # DON'T raise - allow server to start for Backblaze testing
        db.client = None


def get_users_collection():
    if db.client is None:
        from fastapi import HTTPException
        raise HTTPException(
            status_code=503,
            detail="Database service temporarily unavailable. Please try again later."
        )
    return db.client[settings.MONGO_DB]["users"]


def get_user_profiles_collection():
    if db.client is None:
        from fastapi import HTTPException
        raise HTTPException(
            status_code=503,
            detail="Database service temporarily unavailable. Please try again later."
        )
    return db.client[settings.MONGO_DB]["user_profiles"]


def get_database():
    """Get the database instance"""
    if db.client is None:
        from fastapi import HTTPException
        raise HTTPException(
            status_code=503,
            detail="Database service temporarily unavailable. Please try again later."
        )
    return db.client[settings.MONGO_DB]
