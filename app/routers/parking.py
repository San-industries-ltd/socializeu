"""
Parking Router
Handles parking spot listings, bookings, and image management
"""
from fastapi import APIRouter, HTTPException, Depends, UploadFile, File, Form
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Optional, List
from bson.objectid import ObjectId
from datetime import datetime

from app.schemas import (
    ParkingSpotCreate, ParkingSpotUpdate, ParkingSpotResponse,
    BookingCreate, BookingResponse, ParkingStatsResponse,
    LocationDetails, DocumentVerification
)
from app.db import get_database
from app.database.handlers import ParkingHandler, BookingHandler
from app.security import decode_access_token
from app.storage import storage

router = APIRouter(prefix="/parking", tags=["Parking"])
security = HTTPBearer()


async def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Verify JWT token and return user_id"""
    try:
        payload = decode_access_token(credentials.credentials)
        if not payload:
            raise HTTPException(status_code=401, detail="Invalid token")
        
        user_id = payload.get("user_id")
        if not user_id:
            raise HTTPException(status_code=401, detail="User ID not found in token")
        
        return user_id
    except Exception as e:
        print(f"[parking-auth] Token verification failed: {e}")
        raise HTTPException(status_code=401, detail="Invalid token")


# ==================== IMAGE MANAGEMENT ====================

@router.post("/upload-images", summary="Upload parking spot images")
async def upload_parking_images(
    files: List[UploadFile] = File(...),
    spot_id: Optional[str] = Form(None),
    user_id: str = Depends(verify_token)
):
    """
    Upload parking spot images to Backblaze B2
    
    - **files**: List of image files (1-8 images)
    - **spot_id**: Optional parking spot ID for organizing uploads
    - Supports JPG, PNG, GIF up to 10MB each
    
    Returns list of public URLs to store in MongoDB
    """
    try:
        # Upload images to Backblaze B2
        image_urls = await storage.upload_multiple_images(
            files=files,
            user_id=user_id,
            spot_id=spot_id
        )
        
        print(f"[parking-upload] Uploaded {len(image_urls)} images for user={user_id}")
        
        return {
            "success": True,
            "message": f"Successfully uploaded {len(image_urls)} images",
            "image_urls": image_urls,
            "count": len(image_urls)
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[parking-upload] Error: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Failed to upload images: {str(e)}")


@router.delete("/delete-image", summary="Delete parking spot image")
async def delete_parking_image(
    image_url: str,
    user_id: str = Depends(verify_token)
):
    """
    Delete a parking spot image from Backblaze B2
    
    - **image_url**: Full URL of the image to delete
    
    Use when removing images during spot creation/editing
    """
    try:
        success = await storage.delete_image(image_url)
        
        if not success:
            raise HTTPException(status_code=500, detail="Failed to delete image")
        
        print(f"[parking-delete-image] Deleted image for user={user_id}")
        
        return {
            "success": True,
            "message": "Image deleted successfully"
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[parking-delete-image] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to delete image: {str(e)}")


# ==================== PARKING SPOT CRUD ====================

@router.post("/create", response_model=ParkingSpotResponse, summary="Create parking spot")
async def create_parking_spot(
    parking_data: ParkingSpotCreate,
    user_id: str = Depends(verify_token)
):
    """
    Create a new parking spot listing
    
    Required fields:
    - **owner_id**: Must match authenticated user
    - **location**: Full location details (locality, area, region, district, state, country)
    - **images**: List of image URLs (1-8 images)
    - **availability**: Days and time schedule
    - **pricing**: Hourly rate
    - **total_spots**: Number of spots available
    - **terms_accepted**: Must be true
    
    New spots start with "under_review" status pending admin approval
    """
    try:
        # Verify owner_id matches token
        if parking_data.owner_id != user_id:
            raise HTTPException(
                status_code=403, 
                detail="Not authorized to create parking for another user"
            )
        
        db = get_database()
        parking_collection = db["parking_spots"]
        parking_handler = ParkingHandler(parking_collection)
        
        # Create parking spot document
        parking_doc = {
            "owner_id": parking_data.owner_id,
            "location": parking_data.location.dict(),
            "images": parking_data.images,
            "availability": parking_data.availability.dict(),
            "pricing": parking_data.pricing.dict(),
            "total_spots": parking_data.total_spots,
            "available_spots": parking_data.total_spots,
            "spot_type": parking_data.spot_type,
            "description": parking_data.description,
            "amenities": parking_data.amenities,
            "rating": 0.0,
            "total_bookings": 0,
            "total_earnings": 0.0,
            "status": "under_review",  # Starts as under_review
            "verification": {
                "property_document_url": None,
                "identity_document_url": None,
                "verification_status": "pending",
                "verified_at": None
            }
        }
        
        parking_id = await parking_handler.insert_one(parking_doc)
        
        print(f"[parking-create] Created parking spot ID={parking_id} for owner={user_id}")
        
        # Return the created parking spot
        created_spot = await parking_handler.find_one({"_id": ObjectId(parking_id)})
        if not created_spot:
            raise HTTPException(status_code=500, detail="Failed to retrieve created parking spot")
        
        return ParkingSpotResponse(
            id=parking_id,
            owner_id=created_spot["owner_id"],
            location=LocationDetails(**created_spot["location"]),
            images=created_spot["images"],
            availability=created_spot["availability"],
            pricing=created_spot["pricing"],
            total_spots=created_spot["total_spots"],
            available_spots=created_spot["available_spots"],
            spot_type=created_spot["spot_type"],
            description=created_spot.get("description"),
            amenities=created_spot.get("amenities", []),
            rating=created_spot["rating"],
            total_bookings=created_spot["total_bookings"],
            total_earnings=created_spot["total_earnings"],
            status=created_spot["status"],
            verification=DocumentVerification(**created_spot["verification"]),
            created_at=created_spot["created_at"],
            updated_at=created_spot["updated_at"]
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[parking-create] Error: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Failed to create parking spot: {str(e)}")


@router.get("/list", summary="List parking spots with filters")
async def list_parking_spots(
    locality: Optional[str] = None,
    area: Optional[str] = None,
    region: Optional[str] = None,
    district: Optional[str] = None,
    state: Optional[str] = None,
    country: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    available_only: bool = True,
    skip: int = 0,
    limit: int = 50
):
    """
    List all parking spots with optional filters
    
    Query parameters:
    - **locality**: Filter by locality (street name)
    - **area**: Filter by area
    - **region**: Filter by region (North, South, East, West, Central)
    - **district**: Filter by district
    - **state**: Filter by state
    - **country**: Filter by country
    - **min_price**: Minimum hourly rate
    - **max_price**: Maximum hourly rate
    - **available_only**: Show only available spots (default: true)
    - **skip**: Pagination offset
    - **limit**: Number of results (max 100)
    
    Returns paginated list of parking spots
    """
    try:
        db = get_database()
        parking_collection = db["parking_spots"]
        parking_handler = ParkingHandler(parking_collection)
        
        # Build query filter
        query = {}
        
        if locality:
            query["location.locality"] = {"$regex": locality, "$options": "i"}
        if area:
            query["location.area"] = {"$regex": area, "$options": "i"}
        if region:
            query["location.region"] = {"$regex": region, "$options": "i"}
        if district:
            query["location.district"] = {"$regex": district, "$options": "i"}
        if state:
            query["location.state"] = {"$regex": state, "$options": "i"}
        if country:
            query["location.country"] = {"$regex": country, "$options": "i"}
        if min_price is not None:
            query["pricing.hourly_rate"] = {"$gte": min_price}
        if max_price is not None:
            query.setdefault("pricing.hourly_rate", {})["$lte"] = max_price
        if available_only:
            query["available_spots"] = {"$gt": 0}
            query["status"] = "active"
        
        # Get total count
        total = await parking_handler.count_documents(query)
        
        # Get paginated results
        spots = await parking_handler.find_many(query, skip=skip, limit=min(limit, 100))
        
        # Format response
        results = []
        for spot in spots:
            results.append({
                "id": str(spot["_id"]),
                "owner_id": spot["owner_id"],
                "location": spot["location"],
                "images": spot["images"],
                "availability": spot["availability"],
                "pricing": spot["pricing"],
                "total_spots": spot["total_spots"],
                "available_spots": spot["available_spots"],
                "spot_type": spot["spot_type"],
                "description": spot.get("description"),
                "amenities": spot.get("amenities", []),
                "rating": spot["rating"],
                "total_bookings": spot["total_bookings"],
                "status": spot["status"],
                "created_at": spot["created_at"].isoformat(),
                "updated_at": spot["updated_at"].isoformat()
            })
        
        print(f"[parking-list] Found {total} spots, returning {len(results)} results")
        
        return {
            "total": total,
            "skip": skip,
            "limit": limit,
            "results": results
        }
        
    except Exception as e:
        print(f"[parking-list] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to list parking spots: {str(e)}")


@router.get("/{parking_id}", summary="Get parking spot details")
async def get_parking_spot(parking_id: str):
    """
    Get detailed information about a specific parking spot
    
    - **parking_id**: MongoDB ObjectId of the parking spot
    """
    try:
        db = get_database()
        parking_collection = db["parking_spots"]
        parking_handler = ParkingHandler(parking_collection)
        
        spot = await parking_handler.find_one({"_id": ObjectId(parking_id)})
        if not spot:
            raise HTTPException(status_code=404, detail="Parking spot not found")
        
        return {
            "id": str(spot["_id"]),
            "owner_id": spot["owner_id"],
            "location": spot["location"],
            "images": spot["images"],
            "availability": spot["availability"],
            "pricing": spot["pricing"],
            "total_spots": spot["total_spots"],
            "available_spots": spot["available_spots"],
            "spot_type": spot["spot_type"],
            "description": spot.get("description"),
            "amenities": spot.get("amenities", []),
            "rating": spot["rating"],
            "total_bookings": spot["total_bookings"],
            "total_earnings": spot["total_earnings"],
            "status": spot["status"],
            "verification": spot["verification"],
            "created_at": spot["created_at"].isoformat(),
            "updated_at": spot["updated_at"].isoformat()
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[parking-get] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to get parking spot: {str(e)}")


@router.get("/user/{owner_id}", summary="Get user's parking spots")
async def get_user_parking_spots(
    owner_id: str,
    user_id: str = Depends(verify_token)
):
    """
    Get all parking spots created by a specific user
    
    - **owner_id**: User ID of the parking spot owner
    """
    try:
        db = get_database()
        parking_collection = db["parking_spots"]
        parking_handler = ParkingHandler(parking_collection)
        
        spots = await parking_handler.find_by_owner(owner_id)
        
        results = []
        for spot in spots:
            results.append({
                "id": str(spot["_id"]),
                "location": spot["location"],
                "images": spot["images"],
                "total_spots": spot["total_spots"],
                "available_spots": spot["available_spots"],
                "pricing": spot["pricing"],
                "rating": spot["rating"],
                "total_bookings": spot["total_bookings"],
                "total_earnings": spot["total_earnings"],
                "status": spot["status"],
                "created_at": spot["created_at"].isoformat()
            })
        
        print(f"[parking-user] Found {len(results)} spots for user={owner_id}")
        
        return {
            "user_id": owner_id,
            "total_spots": len(results),
            "spots": results
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[parking-user] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to get user parking spots: {str(e)}")


@router.put("/{parking_id}", summary="Update parking spot")
async def update_parking_spot(
    parking_id: str,
    update_data: ParkingSpotUpdate,
    user_id: str = Depends(verify_token)
):
    """
    Update a parking spot (owner only)
    
    - **parking_id**: MongoDB ObjectId of the parking spot
    - Only the owner can update their parking spot
    """
    try:
        db = get_database()
        parking_collection = db["parking_spots"]
        parking_handler = ParkingHandler(parking_collection)
        
        # Check if parking spot exists and user is owner
        spot = await parking_handler.find_one({"_id": ObjectId(parking_id)})
        if not spot:
            raise HTTPException(status_code=404, detail="Parking spot not found")
        
        if spot["owner_id"] != user_id:
            raise HTTPException(
                status_code=403, 
                detail="Not authorized to update this parking spot"
            )
        
        # Build update document
        update_doc: dict = {}
        
        if update_data.location:
            update_doc["location"] = update_data.location.dict()
        if update_data.images:
            update_doc["images"] = update_data.images
        if update_data.availability:
            update_doc["availability"] = update_data.availability.dict()
        if update_data.pricing:
            update_doc["pricing"] = update_data.pricing.dict()
        if update_data.total_spots is not None:
            update_doc["total_spots"] = update_data.total_spots
        if update_data.spot_type:
            update_doc["spot_type"] = update_data.spot_type
        if update_data.description is not None:
            update_doc["description"] = update_data.description
        if update_data.amenities is not None:
            update_doc["amenities"] = update_data.amenities
        if update_data.status:
            update_doc["status"] = update_data.status
        
        success = await parking_handler.update_one(
            {"_id": ObjectId(parking_id)},
            update_doc
        )
        
        if not success:
            raise HTTPException(status_code=500, detail="Failed to update parking spot")
        
        print(f"[parking-update] Updated parking spot {parking_id}")
        
        # Return updated spot
        updated_spot = await parking_handler.find_one({"_id": ObjectId(parking_id)})
        
        if not updated_spot:
            raise HTTPException(status_code=500, detail="Failed to retrieve updated parking spot")
        
        return {
            "id": str(updated_spot["_id"]),
            "location": updated_spot["location"],
            "status": updated_spot["status"],
            "updated_at": updated_spot["updated_at"].isoformat()
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[parking-update] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to update parking spot: {str(e)}")


@router.delete("/{parking_id}", summary="Delete parking spot")
async def delete_parking_spot(
    parking_id: str,
    user_id: str = Depends(verify_token)
):
    """
    Delete a parking spot (owner only)
    
    - **parking_id**: MongoDB ObjectId of the parking spot
    """
    try:
        db = get_database()
        parking_collection = db["parking_spots"]
        parking_handler = ParkingHandler(parking_collection)
        
        # Check if parking spot exists and user is owner
        spot = await parking_handler.find_one({"_id": ObjectId(parking_id)})
        if not spot:
            raise HTTPException(status_code=404, detail="Parking spot not found")
        
        if spot["owner_id"] != user_id:
            raise HTTPException(
                status_code=403, 
                detail="Not authorized to delete this parking spot"
            )
        
        # Delete the parking spot
        success = await parking_handler.delete_one({"_id": ObjectId(parking_id)})
        
        if not success:
            raise HTTPException(status_code=500, detail="Failed to delete parking spot")
        
        print(f"[parking-delete] Deleted parking spot {parking_id}")
        
        return {"message": "Parking spot deleted successfully", "id": parking_id}
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[parking-delete] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to delete parking spot: {str(e)}")


# ==================== BOOKING MANAGEMENT ====================

@router.post("/booking/create", response_model=BookingResponse, summary="Create booking")
async def create_booking(
    booking_data: BookingCreate,
    user_id: str = Depends(verify_token)
):
    """
    Create a new parking booking
    
    - **user_id**: Must match authenticated user
    - **parking_spot_id**: ID of the parking spot to book
    - **booking_date**: Date of booking (YYYY-MM-DD)
    - **start_time**: Start time (HH:MM)
    - **end_time**: End time (HH:MM)
    - **number_of_spots**: Number of spots to book
    
    Automatically calculates total price based on duration and hourly rate
    """
    try:
        # Verify user_id matches token
        if booking_data.user_id != user_id:
            raise HTTPException(
                status_code=403, 
                detail="Not authorized to create booking for another user"
            )
        
        db = get_database()
        parking_collection = db["parking_spots"]
        bookings_collection = db["parking_bookings"]
        
        parking_handler = ParkingHandler(parking_collection)
        booking_handler = BookingHandler(bookings_collection)
        
        # Get parking spot
        spot = await parking_handler.find_one({"_id": ObjectId(booking_data.parking_spot_id)})
        if not spot:
            raise HTTPException(status_code=404, detail="Parking spot not found")
        
        # Check availability
        if spot["available_spots"] < booking_data.number_of_spots:
            raise HTTPException(status_code=400, detail="Not enough spots available")
        
        # Calculate hours and price
        start = datetime.strptime(booking_data.start_time, "%H:%M").time()
        end = datetime.strptime(booking_data.end_time, "%H:%M").time()
        
        start_minutes = start.hour * 60 + start.minute
        end_minutes = end.hour * 60 + end.minute
        total_hours = (end_minutes - start_minutes) / 60.0
        
        if total_hours <= 0:
            raise HTTPException(status_code=400, detail="End time must be after start time")
        
        total_price = total_hours * spot["pricing"]["hourly_rate"] * booking_data.number_of_spots
        
        # Create booking
        booking_details = {
            "booking_date": booking_data.booking_date,
            "start_time": booking_data.start_time,
            "end_time": booking_data.end_time,
            "number_of_spots": booking_data.number_of_spots,
            "total_hours": round(total_hours, 2),
            "total_price": round(total_price, 2)
        }
        
        booking_id = await booking_handler.create_booking(
            booking_data.user_id,
            booking_data.parking_spot_id,
            spot["owner_id"],
            booking_details
        )
        
        # Update available spots
        await parking_handler.update_available_spots(
            booking_data.parking_spot_id,
            -booking_data.number_of_spots
        )
        
        print(f"[booking-create] Created booking {booking_id} for user={user_id}")
        
        # Get created booking
        created_booking = await booking_handler.find_one({"_id": ObjectId(booking_id)})
        
        if not created_booking:
            raise HTTPException(status_code=500, detail="Failed to retrieve created booking")
        
        return BookingResponse(
            id=booking_id,
            user_id=created_booking["user_id"],
            parking_spot_id=created_booking["parking_spot_id"],
            owner_id=created_booking["owner_id"],
            booking_date=created_booking["booking_date"],
            start_time=created_booking["start_time"],
            end_time=created_booking["end_time"],
            number_of_spots=created_booking["number_of_spots"],
            total_hours=created_booking["total_hours"],
            total_price=created_booking["total_price"],
            status=created_booking["status"],
            payment_status=created_booking["payment_status"],
            created_at=created_booking["created_at"],
            updated_at=created_booking["updated_at"]
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[booking-create] Error: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Failed to create booking: {str(e)}")


@router.get("/bookings/user/{booking_user_id}", summary="Get user bookings")
async def get_user_bookings(
    booking_user_id: str,
    user_id: str = Depends(verify_token)
):
    """
    Get all bookings for a user
    
    - **booking_user_id**: User ID to get bookings for
    """
    try:
        db = get_database()
        bookings_collection = db["parking_bookings"]
        booking_handler = BookingHandler(bookings_collection)
        
        bookings = await booking_handler.find_by_user(booking_user_id)
        
        results = []
        for booking in bookings:
            results.append({
                "id": str(booking["_id"]),
                "parking_spot_id": booking["parking_spot_id"],
                "booking_date": booking["booking_date"],
                "start_time": booking["start_time"],
                "end_time": booking["end_time"],
                "total_hours": booking["total_hours"],
                "total_price": booking["total_price"],
                "status": booking["status"],
                "payment_status": booking["payment_status"],
                "created_at": booking["created_at"].isoformat()
            })
        
        print(f"[bookings-user] Found {len(results)} bookings for user={booking_user_id}")
        
        return {
            "user_id": booking_user_id,
            "total_bookings": len(results),
            "bookings": results
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[bookings-user] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to get user bookings: {str(e)}")


@router.get("/stats/{owner_id}", summary="Get parking statistics")
async def get_parking_stats(
    owner_id: str,
    user_id: str = Depends(verify_token)
):
    """
    Get parking statistics for an owner
    
    - **owner_id**: User ID of the parking spot owner
    
    Returns: total spots, active bookings, earnings, ratings
    """
    try:
        db = get_database()
        parking_collection = db["parking_spots"]
        bookings_collection = db["parking_bookings"]
        
        parking_handler = ParkingHandler(parking_collection)
        booking_handler = BookingHandler(bookings_collection)
        
        # Get user's parking spots
        spots = await parking_handler.find_by_owner(owner_id)
        
        total_spots_listed = len(spots)
        total_earnings = sum(spot.get("total_earnings", 0.0) for spot in spots)
        
        # Get active bookings
        spot_ids = [str(spot["_id"]) for spot in spots]
        active_bookings = await booking_handler.count_active_bookings(spot_ids)
        
        # Calculate average rating
        ratings = [spot.get("rating", 0.0) for spot in spots if spot.get("rating", 0.0) > 0]
        average_rating = sum(ratings) / len(ratings) if ratings else 0.0
        
        # Total reviews
        total_reviews = sum(spot.get("total_bookings", 0) for spot in spots)
        
        print(f"[parking-stats] Stats for user={owner_id}: spots={total_spots_listed}, earnings={total_earnings}")
        
        return ParkingStatsResponse(
            total_spots_listed=total_spots_listed,
            active_bookings=active_bookings,
            total_earnings=round(total_earnings, 2),
            average_rating=round(average_rating, 1),
            total_reviews=total_reviews
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[parking-stats] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to get parking stats: {str(e)}")
