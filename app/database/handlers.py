"""
Centralized Database Handlers
Provides reusable database operations for all collections
"""
from typing import Optional, Dict, Any, List
from bson.objectid import ObjectId
from motor.motor_asyncio import AsyncIOMotorCollection
from fastapi import HTTPException
from datetime import datetime


class DatabaseHandler:
    """Generic database handler with common CRUD operations"""
    
    def __init__(self, collection: AsyncIOMotorCollection):
        self.collection = collection
    
    async def find_one(self, query: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Find a single document"""
        try:
            return await self.collection.find_one(query)
        except Exception as e:
            print(f"[db-handler] Error in find_one: {e}")
            raise HTTPException(status_code=500, detail="Database query failed")
    
    async def find_many(
        self, 
        query: Dict[str, Any], 
        skip: int = 0, 
        limit: int = 100,
        sort: Optional[List[tuple]] = None
    ) -> List[Dict[str, Any]]:
        """Find multiple documents with pagination"""
        try:
            cursor = self.collection.find(query).skip(skip).limit(limit)
            if sort:
                cursor = cursor.sort(sort)
            return await cursor.to_list(length=limit)
        except Exception as e:
            print(f"[db-handler] Error in find_many: {e}")
            raise HTTPException(status_code=500, detail="Database query failed")
    
    async def count_documents(self, query: Dict[str, Any]) -> int:
        """Count documents matching query"""
        try:
            return await self.collection.count_documents(query)
        except Exception as e:
            print(f"[db-handler] Error in count_documents: {e}")
            raise HTTPException(status_code=500, detail="Database query failed")
    
    async def insert_one(self, document: Dict[str, Any]) -> str:
        """Insert a single document and return its ID"""
        try:
            document["created_at"] = datetime.utcnow()
            document["updated_at"] = datetime.utcnow()
            result = await self.collection.insert_one(document)
            return str(result.inserted_id)
        except Exception as e:
            print(f"[db-handler] Error in insert_one: {e}")
            raise HTTPException(status_code=500, detail="Failed to insert document")
    
    async def update_one(
        self, 
        query: Dict[str, Any], 
        update_data: Dict[str, Any],
        upsert: bool = False
    ) -> bool:
        """Update a single document"""
        try:
            update_data["updated_at"] = datetime.utcnow()
            result = await self.collection.update_one(
                query, 
                {"$set": update_data},
                upsert=upsert
            )
            return result.modified_count > 0 or (upsert and result.upserted_id is not None)
        except Exception as e:
            print(f"[db-handler] Error in update_one: {e}")
            raise HTTPException(status_code=500, detail="Failed to update document")
    
    async def delete_one(self, query: Dict[str, Any]) -> bool:
        """Delete a single document"""
        try:
            result = await self.collection.delete_one(query)
            return result.deleted_count > 0
        except Exception as e:
            print(f"[db-handler] Error in delete_one: {e}")
            raise HTTPException(status_code=500, detail="Failed to delete document")
    
    async def increment_field(
        self, 
        query: Dict[str, Any], 
        field: str, 
        amount: int = 1
    ) -> bool:
        """Increment a numeric field"""
        try:
            result = await self.collection.update_one(
                query,
                {
                    "$inc": {field: amount},
                    "$set": {"updated_at": datetime.utcnow()}
                }
            )
            return result.modified_count > 0
        except Exception as e:
            print(f"[db-handler] Error in increment_field: {e}")
            raise HTTPException(status_code=500, detail="Failed to increment field")


class UserHandler(DatabaseHandler):
    """Specialized handler for users collection"""
    
    async def find_by_email(self, email: str) -> Optional[Dict[str, Any]]:
        """Find user by email"""
        return await self.find_one({"email": email})
    
    async def find_by_id(self, user_id: str) -> Optional[Dict[str, Any]]:
        """Find user by ID"""
        try:
            return await self.find_one({"_id": ObjectId(user_id)})
        except Exception:
            return None
    
    async def create_user(self, email: str, hashed_password: str, full_name: Optional[str] = None) -> str:
        """Create a new user"""
        user_doc = {
            "email": email,
            "password": hashed_password,
            "hashed_password": hashed_password,  # Keep both for backward compatibility
            "full_name": full_name or email.split('@')[0],  # Use email username as default
            "onboarding_completed": False
        }
        return await self.insert_one(user_doc)
    
    async def update_password(self, user_id: str, hashed_password: str) -> bool:
        """Update user password"""
        # Update both fields to remain compatible with older records that
        # used the `hashed_password` field and newer code that uses `password`.
        return await self.update_one(
            {"_id": ObjectId(user_id)},
            {"password": hashed_password, "hashed_password": hashed_password}
        )
    
    async def mark_onboarding_complete(self, user_id: str) -> bool:
        """Mark user's onboarding as complete"""
        return await self.update_one(
            {"_id": ObjectId(user_id)},
            {"onboarding_completed": True}
        )


class ProfileHandler(DatabaseHandler):
    """Specialized handler for user profiles collection"""
    
    async def find_by_user_id(self, user_id: str) -> Optional[Dict[str, Any]]:
        """Find profile by user_id"""
        return await self.find_one({"user_id": user_id})
    
    async def create_profile(self, user_id: str) -> str:
        """Create initial onboarding profile"""
        profile_doc = {
            "_id": f"profile_{user_id}",
            "user_id": user_id,
            "language": "English",
            "country": None,
            "personal_info": {},
            "interests": {
                "selected": [],
                "is_private": False
            },
            "onboarding_status": {
                "completed": False,
                "current_step": 1
            }
        }
        return await self.insert_one(profile_doc)
    
    async def update_onboarding_step(
        self, 
        user_id: str, 
        step: int, 
        data: Dict[str, Any]
    ) -> bool:
        """Update onboarding step and data"""
        update_data = {
            "onboarding_status.current_step": step
        }
        
        # Merge provided data
        for key, value in data.items():
            if key in ["personal_info", "interests"]:
                profile = await self.find_by_user_id(user_id)
                if profile:
                    existing_nested = profile.get(key, {})
                    if isinstance(value, dict):
                        existing_nested.update(value)
                        update_data[key] = existing_nested
                    else:
                        update_data[key] = value
            elif key in ["language", "country"]:
                update_data[key] = value
        
        return await self.update_one(
            {"user_id": user_id},
            update_data
        )
    
    async def complete_onboarding(self, user_id: str) -> bool:
        """Mark profile onboarding as complete"""
        return await self.update_one(
            {"user_id": user_id},
            {"onboarding_status.completed": True}
        )


class ParkingHandler(DatabaseHandler):
    """Specialized handler for parking spots collection"""
    
    async def find_by_owner(self, owner_id: str) -> List[Dict[str, Any]]:
        """Find all parking spots by owner"""
        return await self.find_many({"owner_id": owner_id})
    
    async def find_available_spots(
        self, 
        filters: Dict[str, Any], 
        skip: int = 0, 
        limit: int = 50
    ) -> List[Dict[str, Any]]:
        """Find available parking spots with filters"""
        query = {"available_spots": {"$gt": 0}, "status": "active"}
        query.update(filters)
        return await self.find_many(query, skip=skip, limit=limit)
    
    async def update_available_spots(
        self, 
        parking_id: str, 
        delta: int
    ) -> bool:
        """Increment or decrement available spots"""
        return await self.increment_field(
            {"_id": ObjectId(parking_id)},
            "available_spots",
            delta
        )
    
    async def update_earnings(
        self, 
        parking_id: str, 
        amount: float
    ) -> bool:
        """Add to total earnings"""
        try:
            result = await self.collection.update_one(
                {"_id": ObjectId(parking_id)},
                {
                    "$inc": {
                        "total_earnings": amount,
                        "total_bookings": 1
                    },
                    "$set": {"updated_at": datetime.utcnow()}
                }
            )
            return result.modified_count > 0
        except Exception as e:
            print(f"[parking-handler] Error updating earnings: {e}")
            return False


class BookingHandler(DatabaseHandler):
    """Specialized handler for parking bookings collection"""
    
    async def find_by_user(self, user_id: str) -> List[Dict[str, Any]]:
        """Find all bookings for a user"""
        return await self.find_many(
            {"user_id": user_id},
            sort=[("created_at", -1)]
        )
    
    async def find_by_owner(self, owner_id: str) -> List[Dict[str, Any]]:
        """Find all bookings for an owner's parking spots"""
        return await self.find_many(
            {"owner_id": owner_id},
            sort=[("created_at", -1)]
        )
    
    async def count_active_bookings(self, parking_spot_ids: List[str]) -> int:
        """Count active bookings for given parking spots"""
        return await self.count_documents({
            "parking_spot_id": {"$in": parking_spot_ids},
            "status": {"$in": ["pending", "confirmed"]}
        })
    
    async def create_booking(
        self,
        user_id: str,
        parking_spot_id: str,
        owner_id: str,
        booking_details: Dict[str, Any]
    ) -> str:
        """Create a new booking"""
        booking_doc = {
            "user_id": user_id,
            "parking_spot_id": parking_spot_id,
            "owner_id": owner_id,
            **booking_details,
            "status": "pending",
            "payment_status": "pending"
        }
        return await self.insert_one(booking_doc)
