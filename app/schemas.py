from pydantic import BaseModel, EmailStr, validator
from typing import Optional, List, Dict, Any
from datetime import datetime


class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None
    
    @validator('password')
    def validate_password(cls, v):
        if len(v) < 7:
            raise ValueError('Password must be at least 7 characters long')
        return v


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserInDB(BaseModel):
    id: Optional[str]
    email: EmailStr
    hashed_password: str
    full_name: Optional[str] = None


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str  # Added user_id for tracking
    email: str    # Added email for frontend convenience
    full_name: Optional[str] = None  # Added for personalization


class ChangePassword(BaseModel):
    current_password: str
    new_password: str


class ResetPassword(BaseModel):
    email: EmailStr
    new_password: str
    
    @validator('new_password')
    def validate_new_password(cls, v):
        if len(v) < 7:
            raise ValueError('New password must be at least 7 characters long')
        return v


# Onboarding Schemas
class PersonalInfo(BaseModel):
    username: Optional[str] = None
    city: Optional[str] = None
    phone_number: Optional[str] = None
    occupation: Optional[str] = None
    age: Optional[int] = None
    birthday: Optional[str] = None  # Format: "YYYY-MM-DD"
    bio: Optional[str] = None


class Interests(BaseModel):
    selected: Optional[List[str]] = []
    is_private: Optional[bool] = False


class OnboardingStatus(BaseModel):
    completed: bool = False
    current_step: int = 1


class UserProfile(BaseModel):
    user_id: str
    language: Optional[str] = "English"
    country: Optional[str] = None
    personal_info: Optional[PersonalInfo] = PersonalInfo()
    interests: Optional[Interests] = Interests()
    onboarding_status: Optional[OnboardingStatus] = OnboardingStatus()
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


class OnboardingStart(BaseModel):
    user_id: str


class OnboardingUpdate(BaseModel):
    user_id: str
    step: int
    data: Dict[str, Any]


class OnboardingComplete(BaseModel):
    user_id: str


class OnboardingResponse(BaseModel):
    user_id: str
    current_step: int
    completed: bool
    profile_data: Optional[Dict[str, Any]] = None


# Car Parking Schemas
class LocationDetails(BaseModel):
    locality: str  # Street name (e.g., Bharati Colony)
    area: str  # Area name (e.g., Peelamedu)
    region: str  # Direction (e.g., Coimbatore North)
    district: str  # District name (e.g., Coimbatore)
    state: str  # State name (e.g., Tamil Nadu)
    country: str  # Country name (e.g., India)
    
    @validator('locality', 'area', 'region', 'district', 'state', 'country')
    def validate_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('Location field cannot be empty')
        return v.strip()


class AvailabilitySchedule(BaseModel):
    days: List[str]  # ['Mon', 'Tue', 'Wed', ...]
    start_time: str  # Format: "09:00"
    end_time: str  # Format: "18:00"
    
    @validator('days')
    def validate_days(cls, v):
        valid_days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        if not v:
            raise ValueError('At least one day must be selected')
        for day in v:
            if day not in valid_days:
                raise ValueError(f'Invalid day: {day}')
        return v


class PricingDetails(BaseModel):
    hourly_rate: float  # Price per hour in INR
    currency: str = "INR"
    
    @validator('hourly_rate')
    def validate_rate(cls, v):
        if v <= 0:
            raise ValueError('Hourly rate must be greater than 0')
        if v > 10000:
            raise ValueError('Hourly rate cannot exceed ₹10,000')
        return round(v, 2)


class DocumentVerification(BaseModel):
    property_document_url: Optional[str] = None
    identity_document_url: Optional[str] = None
    verification_status: str = "pending"  # pending, verified, rejected
    verified_at: Optional[datetime] = None


class ParkingSpotCreate(BaseModel):
    owner_id: str
    location: LocationDetails
    images: List[str]  # List of image URLs
    availability: AvailabilitySchedule
    pricing: PricingDetails
    total_spots: int = 1
    spot_type: Optional[str] = "standard"  # standard, covered, ev_charging
    description: Optional[str] = None
    amenities: Optional[List[str]] = []  # ['cctv', 'security', 'covered', 'ev_charging']
    terms_accepted: bool = False
    
    @validator('total_spots')
    def validate_spots(cls, v):
        if v < 1:
            raise ValueError('At least 1 spot must be available')
        if v > 100:
            raise ValueError('Cannot exceed 100 spots')
        return v
    
    @validator('images')
    def validate_images(cls, v):
        if not v or len(v) == 0:
            raise ValueError('At least one image is required')
        if len(v) > 8:
            raise ValueError('Maximum 8 images allowed')
        return v
    
    @validator('terms_accepted')
    def validate_terms(cls, v):
        if not v:
            raise ValueError('You must accept the terms and conditions')
        return v


class ParkingSpotUpdate(BaseModel):
    location: Optional[LocationDetails] = None
    images: Optional[List[str]] = None
    availability: Optional[AvailabilitySchedule] = None
    pricing: Optional[PricingDetails] = None
    total_spots: Optional[int] = None
    spot_type: Optional[str] = None
    description: Optional[str] = None
    amenities: Optional[List[str]] = None
    status: Optional[str] = None  # active, inactive, booked


class ParkingSpotResponse(BaseModel):
    id: str
    owner_id: str
    location: LocationDetails
    images: List[str]
    availability: AvailabilitySchedule
    pricing: PricingDetails
    total_spots: int
    available_spots: int
    spot_type: str
    description: Optional[str]
    amenities: List[str]
    rating: float = 0.0
    total_bookings: int = 0
    total_earnings: float = 0.0
    status: str = "active"  # active, inactive, booked, under_review
    verification: DocumentVerification
    created_at: datetime
    updated_at: datetime


class ParkingSpotFilter(BaseModel):
    locality: Optional[str] = None
    area: Optional[str] = None
    region: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None
    min_price: Optional[float] = None
    max_price: Optional[float] = None
    date: Optional[str] = None  # Format: "YYYY-MM-DD"
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    amenities: Optional[List[str]] = None
    spot_type: Optional[str] = None
    available_only: bool = True


class BookingCreate(BaseModel):
    user_id: str
    parking_spot_id: str
    booking_date: str  # Format: "YYYY-MM-DD"
    start_time: str  # Format: "09:00"
    end_time: str  # Format: "18:00"
    number_of_spots: int = 1
    
    @validator('number_of_spots')
    def validate_booking_spots(cls, v):
        if v < 1:
            raise ValueError('At least 1 spot must be booked')
        return v


class BookingResponse(BaseModel):
    id: str
    user_id: str
    parking_spot_id: str
    owner_id: str
    booking_date: str
    start_time: str
    end_time: str
    number_of_spots: int
    total_hours: float
    total_price: float
    status: str  # pending, confirmed, cancelled, completed
    payment_status: str  # pending, paid, refunded
    created_at: datetime
    updated_at: datetime


class BookingUpdate(BaseModel):
    status: Optional[str] = None  # confirmed, cancelled, completed
    payment_status: Optional[str] = None


class ParkingStatsResponse(BaseModel):
    total_spots_listed: int
    active_bookings: int
    total_earnings: float
    average_rating: float
    total_reviews: int
