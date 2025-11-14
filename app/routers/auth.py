"""
Authentication Router
Handles user signup, signin, password management, and profile access
"""
from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from bson.objectid import ObjectId

from app.schemas import UserCreate, UserLogin, Token, ResetPassword
from app.db import get_users_collection
from app.security import hash_password, verify_password, create_access_token, decode_access_token
from app.database.handlers import UserHandler

router = APIRouter(prefix="/auth", tags=["Authentication"])
security = HTTPBearer()


async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Dependency to extract and validate current user from JWT token"""
    print(f"[auth] Validating token for user tracking")
    try:
        payload = decode_access_token(credentials.credentials)
        user_id = payload.get("user_id")
        email = payload.get("email")
        
        if user_id is None:
            print("[auth] No user_id in token")
            raise HTTPException(status_code=401, detail="Invalid token")
        
        # Verify user still exists in database
        users_collection = get_users_collection()
        user_handler = UserHandler(users_collection)
        user = await user_handler.find_by_id(user_id)
        
        if not user:
            print(f"[auth] User {user_id} not found in database")
            raise HTTPException(status_code=401, detail="User not found")
        
        print(f"[auth] Token validated for user_id={user_id}, email={email}")
        return {
            "user_id": user_id,
            "email": user.get("email"),
            "full_name": user.get("full_name")
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"[auth] Token validation error: {e}")
        raise HTTPException(status_code=401, detail="Invalid token")


@router.post("/signup", response_model=Token, summary="Register new user")
async def signup(user: UserCreate):
    """
    Register a new user account
    
    - **email**: Valid email address
    - **password**: Minimum 7 characters
    - **full_name**: User's full name
    
    Returns JWT access token for immediate authentication
    """
    try:
        users_collection = get_users_collection()
        user_handler = UserHandler(users_collection)
        
        # Check if user already exists
        existing_user = await user_handler.find_by_email(user.email)
        if existing_user:
            raise HTTPException(status_code=400, detail="Email already registered")
        
        # Hash password and create user
        hashed_pw = hash_password(user.password)
        user_id = await user_handler.create_user(
            user.email, 
            hashed_pw, 
            user.full_name if user.full_name else user.email.split('@')[0]
        )
        
        # Create access token
        token = create_access_token({"user_id": user_id, "email": user.email})
        
        print(f"[signup] New user created: user_id={user_id}, email={user.email}")
        
        return {
            "access_token": token,
            "token_type": "bearer",
            "user_id": user_id,
            "email": user.email,
            "full_name": user.full_name if user.full_name else user.email.split('@')[0]
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"[signup] Error: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@router.post("/signin", response_model=Token, summary="User login")
async def signin(user: UserLogin):
    """
    Authenticate user and get access token
    
    - **email**: Registered email address
    - **password**: User password
    
    Returns JWT access token and user information
    """
    try:
        users_collection = get_users_collection()
        user_handler = UserHandler(users_collection)
        
        print(f"[signin] Login attempt for email={user.email}")
        
        # Find user by email
        user_doc = await user_handler.find_by_email(user.email)
        if not user_doc:
            print(f"[signin] User not found with email={user.email}")
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Verify password - check both 'password' and 'hashed_password' for backward compatibility
        stored_password = user_doc.get("password") or user_doc.get("hashed_password", "")
        if not stored_password or not verify_password(user.password, stored_password):
            print(f"[signin] Invalid password for email={user.email}")
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Create access token
        user_id = str(user_doc["_id"])
        token = create_access_token({"user_id": user_id, "email": user.email})
        
        print(f"[signin] Successful login for user_id={user_id}")
        return {
            "access_token": token,
            "token_type": "bearer",
            "user_id": user_id,
            "email": user.email,
            "full_name": user_doc.get("full_name"),
            "onboarding_completed": user_doc.get("onboarding_completed", False)
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"[signin] Error: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@router.post("/change-password", summary="Change user password")
async def change_password(password_data: ResetPassword):
    """
    Reset user password (no authentication required)
    
    - **email**: User's email address
    - **new_password**: New password (minimum 7 characters)
    
    Use this endpoint for password reset functionality
    """
    try:
        users_collection = get_users_collection()
        user_handler = UserHandler(users_collection)
        
        print(f"[change-password] Password change request for email={password_data.email}")
        
        # Find user by email
        user = await user_handler.find_by_email(password_data.email)
        if not user:
            print(f"[change-password] User not found with email={password_data.email}")
            raise HTTPException(
                status_code=404, 
                detail="No account found with this email address."
            )

        # Update password - update both fields for backward compatibility
        new_hashed = hash_password(password_data.new_password)
        user_id = str(user["_id"])
        
        # Update both 'password' and 'hashed_password' fields
        users_collection = get_users_collection()
        result = await users_collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {
                "password": new_hashed,
                "hashed_password": new_hashed  # Keep both for compatibility
            }}
        )
        
        if result.modified_count > 0:
            print(f"[change-password] Password updated successfully for user_id={user_id}")
            return {
                "detail": "Password updated successfully",
                "email": password_data.email
            }
        else:
            print(f"[change-password] Failed to update password for email={password_data.email}")
            raise HTTPException(status_code=500, detail="Failed to update password")
    
    except HTTPException:
        raise
    except Exception as e:
        print(f"[change-password] Unexpected error: {e}")
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/profile", summary="Get current user profile")
async def get_profile(current_user = Depends(get_current_user)):
    """
    Get authenticated user's profile information
    
    Requires valid JWT token in Authorization header
    """
    user_id = current_user["user_id"]
    print(f"[profile] Fetching profile for user_id={user_id}")
    
    # Get onboarding status from users collection
    users_collection = get_users_collection()
    user_handler = UserHandler(users_collection)
    user_doc = await user_handler.find_by_id(user_id)
    onboarding_completed = user_doc.get("onboarding_completed", False) if user_doc else False
    
    return {
        "user_id": user_id,
        "email": current_user["email"],
        "full_name": current_user["full_name"],
        "onboarding_completed": onboarding_completed,
        "message": f"Profile data for user {user_id}"
    }


@router.get("/users", summary="List all users")
async def list_users(current_user = Depends(get_current_user)):
    """
    List all registered users (requires authentication)
    
    Returns basic user information without sensitive data
    """
    try:
        users_collection = get_users_collection()
        user_handler = UserHandler(users_collection)
        
        print(f"[users] Fetching all users for user_id={current_user['user_id']}")
        
        # Fetch all users
        users_list = await user_handler.find_many({})
        
        results = []
        for user in users_list:
            results.append({
                "id": str(user["_id"]),
                "email": user.get("email"),
                "full_name": user.get("full_name"),
                "onboarding_completed": user.get("onboarding_completed", False)
            })
        
        print(f"[users] Found {len(results)} users")
        return {
            "users": results,
            "total": len(results)
        }
        
    except Exception as e:
        print(f"[users] Error fetching users: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch users")
