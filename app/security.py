from datetime import datetime, timedelta
from jose import jwt, JWTError
from typing import Optional
from app.core.config import settings
import hashlib
import bcrypt

# Use direct bcrypt instead of passlib to avoid version conflicts
# This provides better control over the hashing process


def hash_password(password: str) -> str:
    # Validate minimum password length
    if len(password) < 7:
        raise ValueError("Password must be at least 7 characters long")
    
    # Convert password to bytes
    password_bytes = password.encode('utf-8')
    
    # Always use SHA256 pre-hash for consistency and to avoid bcrypt 72-byte limit
    # This ensures any password works and provides consistent behavior
    password_hash = hashlib.sha256(password_bytes).hexdigest()
    
    # Generate salt and hash with bcrypt
    salt = bcrypt.gensalt(rounds=12)
    hashed = bcrypt.hashpw(password_hash.encode('utf-8'), salt)
    
    print(f"[security] Password hashed successfully (original: {len(password)} chars, SHA256+bcrypt)")
    return hashed.decode('utf-8')


def verify_password(plain_password: str, hashed_password: str) -> bool:
    # Validate minimum password length
    if len(plain_password) < 7:
        print("[security] Password too short for verification")
        return False
    
    try:
        # Apply same transformation as in hashing
        password_bytes = plain_password.encode('utf-8')
        password_hash = hashlib.sha256(password_bytes).hexdigest()
        
        # Verify with bcrypt
        ok = bcrypt.checkpw(password_hash.encode('utf-8'), hashed_password.encode('utf-8'))
        print(f"[security] Password verification result: {ok}")
        return ok
    except Exception as e:
        print(f"[security] Password verification failed: {e}")
        return False


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    token = jwt.encode(to_encode, settings.JWT_SECRET, algorithm=settings.JWT_ALGORITHM)
    print(f"[security] Created access token for user_id: {data.get('user_id')}, email: {data.get('email')}")
    return token


def decode_access_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.JWT_ALGORITHM])
        print(f"[security] Decoded token for user_id: {payload.get('user_id')}")
        return payload
    except JWTError as e:
        print(f"[security] Token decode failed: {e}")
        raise
