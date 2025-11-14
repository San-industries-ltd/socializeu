"""
Onboarding Router
Handles user onboarding flow and profile creation
"""
from fastapi import APIRouter, HTTPException, Depends
from bson.objectid import ObjectId

from app.schemas import (
    OnboardingStart, OnboardingUpdate, OnboardingComplete, OnboardingResponse
)
from app.db import get_users_collection, get_user_profiles_collection
from app.database.handlers import ProfileHandler, UserHandler
from app.routers.auth import get_current_user

router = APIRouter(prefix="/onboarding", tags=["Onboarding"])


@router.post("/start", response_model=OnboardingResponse, summary="Start onboarding process")
async def start_onboarding(request: OnboardingStart, current_user = Depends(get_current_user)):
    """
    Initialize onboarding for a user
    
    - **user_id**: Must match authenticated user
    
    Creates initial profile with step 1
    Returns existing profile if already started
    """
    try:
        user_profiles = get_user_profiles_collection()
        profile_handler = ProfileHandler(user_profiles)
        user_id = request.user_id
        
        # Verify the user_id matches the authenticated user
        if user_id != current_user["user_id"]:
            raise HTTPException(status_code=403, detail="Access denied")
        
        print(f"[onboarding-start] Starting onboarding for user_id={user_id}")
        
        # Check if onboarding profile already exists
        existing_profile = await profile_handler.find_by_user_id(user_id)
        if existing_profile:
            print(f"[onboarding-start] Profile already exists for user_id={user_id}")
            return OnboardingResponse(
                user_id=user_id,
                current_step=existing_profile.get("onboarding_status", {}).get("current_step", 1),
                completed=existing_profile.get("onboarding_status", {}).get("completed", False),
                profile_data=existing_profile
            )
        
        # Create new onboarding profile
        profile_id = await profile_handler.create_profile(user_id)
        
        # Fetch created profile
        new_profile = await profile_handler.find_by_user_id(user_id)
        
        print(f"[onboarding-start] Created new profile for user_id={user_id}")
        
        return OnboardingResponse(
            user_id=user_id,
            current_step=1,
            completed=False,
            profile_data=new_profile
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[onboarding-start] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to start onboarding: {str(e)}")


@router.put("/update", response_model=OnboardingResponse, summary="Update onboarding step")
async def update_onboarding(request: OnboardingUpdate, current_user = Depends(get_current_user)):
    """
    Update onboarding step and field data
    
    - **user_id**: Must match authenticated user
    - **step**: Current step number
    - **data**: Dictionary of fields to update
    
    Merges nested objects (personal_info, interests) with existing data
    """
    try:
        user_profiles = get_user_profiles_collection()
        profile_handler = ProfileHandler(user_profiles)
        user_id = request.user_id
        
        # Verify the user_id matches the authenticated user
        if user_id != current_user["user_id"]:
            raise HTTPException(status_code=403, detail="Access denied")
        
        print(f"[onboarding-update] Updating step {request.step} for user_id={user_id}")
        
        # Find existing profile
        profile = await profile_handler.find_by_user_id(user_id)
        if not profile:
            raise HTTPException(
                status_code=404, 
                detail="Onboarding profile not found. Please start onboarding first."
            )
        
        # Update the profile
        success = await profile_handler.update_onboarding_step(
            user_id, 
            request.step, 
            request.data
        )
        
        if not success:
            raise HTTPException(status_code=500, detail="Failed to update onboarding data")
        
        # Fetch updated profile
        updated_profile = await profile_handler.find_by_user_id(user_id)
        
        if not updated_profile:
            raise HTTPException(status_code=404, detail="Profile not found after update")
        
        onboarding_status = updated_profile.get("onboarding_status") or {}
        
        return OnboardingResponse(
            user_id=user_id,
            current_step=onboarding_status.get("current_step", request.step),
            completed=onboarding_status.get("completed", False),
            profile_data=updated_profile
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[onboarding-update] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to update onboarding: {str(e)}")


@router.get("/progress/{user_id}", response_model=OnboardingResponse, summary="Get onboarding progress")
async def get_onboarding_progress(user_id: str, current_user = Depends(get_current_user)):
    """
    Fetch current onboarding progress and data
    
    - **user_id**: Must match authenticated user
    
    Returns current step, completion status, and all profile data
    """
    try:
        # Verify the user_id matches the authenticated user
        if user_id != current_user["user_id"]:
            raise HTTPException(status_code=403, detail="Access denied")
        
        user_profiles = get_user_profiles_collection()
        profile_handler = ProfileHandler(user_profiles)
        
        print(f"[onboarding-progress] Fetching progress for user_id={user_id}")
        
        profile = await profile_handler.find_by_user_id(user_id)
        if not profile:
            raise HTTPException(
                status_code=404, 
                detail="Onboarding profile not found. Please start onboarding first."
            )
        
        return OnboardingResponse(
            user_id=user_id,
            current_step=profile.get("onboarding_status", {}).get("current_step", 1),
            completed=profile.get("onboarding_status", {}).get("completed", False),
            profile_data=profile
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[onboarding-progress] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to fetch onboarding progress: {str(e)}")


@router.post("/complete", response_model=OnboardingResponse, summary="Complete onboarding")
async def complete_onboarding(request: OnboardingComplete, current_user = Depends(get_current_user)):
    """
    Mark onboarding as completed
    
    - **user_id**: Must match authenticated user
    
    Updates both user_profiles and users collections
    Sets onboarding_completed flag to true
    """
    try:
        user_id = request.user_id
        
        # Verify the user_id matches the authenticated user
        if user_id != current_user["user_id"]:
            raise HTTPException(status_code=403, detail="Access denied")
        
        user_profiles = get_user_profiles_collection()
        users = get_users_collection()
        
        profile_handler = ProfileHandler(user_profiles)
        user_handler = UserHandler(users)
        
        print(f"[onboarding-complete] Completing onboarding for user_id={user_id}")
        
        # Update the profile
        profile_success = await profile_handler.complete_onboarding(user_id)
        
        # Update the user
        user_success = await user_handler.mark_onboarding_complete(user_id)
        
        if not profile_success or not user_success:
            print(f"[onboarding-complete] Warning: Some updates may have failed for user_id={user_id}")
        
        # Fetch final profile data
        final_profile = await profile_handler.find_by_user_id(user_id)
        
        if not final_profile:
            raise HTTPException(status_code=404, detail="Profile not found after completion")
        
        onboarding_status = final_profile.get("onboarding_status") or {}
        
        print(f"[onboarding-complete] Successfully completed onboarding for user_id={user_id}")
        
        return OnboardingResponse(
            user_id=user_id,
            current_step=onboarding_status.get("current_step", 1),
            completed=True,
            profile_data=final_profile
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"[onboarding-complete] Error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to complete onboarding: {str(e)}")
