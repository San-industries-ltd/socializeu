# FastAPI Authentication API Documentation

## Overview
This FastAPI authentication system provides secure user management with JWT tokens and user tracking capabilities. It uses MongoDB for data storage with bcrypt password hashing and supports CORS for frontend integration.

## Base URL
```
http://127.0.0.1:8000
```

## Authentication Flow
1. **Signup** → Create new user account → Get access token + user_id
2. **Signin** → Login with credentials → Get access token + user_id  
3. **Use token** → Include in Authorization header for protected routes
4. **Track user** → Use user_id for personalization and activity tracking

---

## API Endpoints

### 1. Health Check
**GET** `/health`

Check if the API is running.

**Request:**
```bash
curl -X GET "http://127.0.0.1:8000/health"
```

**Response:**
```json
{
  "status": "healthy",
  "message": "FastAPI Auth API is running"
}
```

---

### 2. User Signup
**POST** `/signup`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "full_name": "John Doe"
}
```

**Validation Rules:**
- Email must be valid format
- Password must be at least 7 characters
- Full name is optional

**Request Example:**
```bash
curl -X POST "http://127.0.0.1:8000/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepass123",
    "full_name": "John Doe"
  }'
```

**Success Response (201):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user_id": "674e1234567890abcdef1234",
  "email": "john@example.com",
  "full_name": "John Doe"
}
```

**Error Response (400):**
```json
{
  "detail": "Email already registered"
}
```

**Password Validation Error (422):**
```json
{
  "detail": [
    {
      "type": "value_error",
      "loc": ["body", "password"],
      "msg": "Value error, Password must be at least 7 characters long",
      "input": "short"
    }
  ]
}
```

---

### 3. User Signin
**POST** `/signin`

Login with existing user credentials.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Request Example:**
```bash
curl -X POST "http://127.0.0.1:8000/signin" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

**Success Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user_id": "674e1234567890abcdef1234",
  "email": "john@example.com",
  "full_name": "John Doe"
}
```

**Error Responses:**

**Email not found (404):**
```json
{
  "detail": "No account found with this email address. Please check your email or sign up."
}
```

**Incorrect password (401):**
```json
{
  "detail": "Incorrect password. Please try again."
}
```

---

### 4. Get User Profile
**GET** `/profile`

Get current user's profile information (requires authentication).

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Example:**
```bash
curl -X GET "http://127.0.0.1:8000/profile" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Success Response (200):**
```json
{
  "user_id": "674e1234567890abcdef1234",
  "email": "john@example.com",
  "full_name": "John Doe",
  "message": "Profile data for user 674e1234567890abcdef1234"
}
```

**Error Response (401):**
```json
{
  "detail": "Invalid token"
}
```

---

### 5. Change Password
**POST** `/change-password`

Change user's password using only email and new password (no authentication required).

**Request Body:**
```json
{
  "email": "user@example.com",
  "new_password": "newpassword456"
}
```

**Validation Rules:**
- Email must be valid format
- New password must be at least 7 characters

**Request Example:**
```bash
curl -X POST "http://127.0.0.1:8000/change-password" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "new_password": "newsecurepass456"
  }'
```

**Success Response (200):**
```json
{
  "detail": "Password updated successfully",
  "email": "john@example.com"
}
```

**Error Responses:**

**Email not found (404):**
```json
{
  "detail": "No account found with this email address."
}
```

**Validation Error (422):**
```json
{
  "detail": [
    {
      "type": "value_error",
      "loc": ["body", "new_password"],
      "msg": "Value error, New password must be at least 7 characters long",
      "input": "short"
    }
  ]
}
```

---

## Frontend Integration Examples

### JavaScript/TypeScript

#### 1. Signup Implementation
```javascript
const signup = async (email, password, fullName) => {
  try {
    const response = await fetch('http://127.0.0.1:8000/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        full_name: fullName
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Signup failed');
    }

    const data = await response.json();
    
    // Store authentication data
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('user_id', data.user_id);
    localStorage.setItem('email', data.email);
    localStorage.setItem('full_name', data.full_name);
    
    return data;
  } catch (error) {
    console.error('Signup error:', error);
    throw error;
  }
};
```

#### 2. Signin Implementation with Specific Error Handling
```javascript
const signin = async (email, password) => {
  try {
    const response = await fetch('http://127.0.0.1:8000/signin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password
      })
    });

    if (!response.ok) {
      const error = await response.json();
      
      // Handle specific error cases
      if (response.status === 404) {
        // Email not found
        throw new Error('No account found with this email address. Please check your email or sign up.');
      } else if (response.status === 401) {
        // Incorrect password
        throw new Error('Incorrect password. Please try again.');
      } else {
        // Other errors
        throw new Error(error.detail || 'Login failed');
      }
    }

    const data = await response.json();
    
    // Store authentication data
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('user_id', data.user_id);
    localStorage.setItem('email', data.email);
    localStorage.setItem('full_name', data.full_name);
    
    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

// Usage example with UI feedback
const handleSignin = async (email, password) => {
  try {
    const result = await signin(email, password);
    // Success - redirect to dashboard
    window.location.href = '/dashboard';
  } catch (error) {
    // Show specific error message to user
    const errorMessage = error.message;
    
    if (errorMessage.includes('No account found')) {
      // Show option to sign up
      showErrorWithSignupOption(errorMessage);
    } else if (errorMessage.includes('Incorrect password')) {
      // Highlight password field, maybe show forgot password
      showPasswordError(errorMessage);
    } else {
      // General error
      showGeneralError(errorMessage);
    }
  }
};
```

#### 3. Authenticated API Calls
```javascript
const makeAuthenticatedRequest = async (url, options = {}) => {
  const token = localStorage.getItem('access_token');
  
  if (!token) {
    throw new Error('No access token found');
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    }
  });

  if (response.status === 401) {
    // Token expired or invalid - redirect to login
    localStorage.clear();
    window.location.href = '/login';
    return;
  }

  return response;
};

// Example: Get user profile
const getUserProfile = async () => {
  try {
    const response = await makeAuthenticatedRequest('http://127.0.0.1:8000/profile');
    const profile = await response.json();
    return profile;
  } catch (error) {
    console.error('Profile fetch error:', error);
    throw error;
  }
};

// Example: Change password (no authentication needed)
const changePassword = async (email, newPassword) => {
  try {
    const response = await fetch('http://127.0.0.1:8000/change-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email,
        new_password: newPassword
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Password change failed');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Password change error:', error);
    throw error;
  }
};
```

#### 4. Authentication State Management
```javascript
class AuthService {
  constructor() {
    this.baseUrl = 'http://127.0.0.1:8000';
  }

  // Check if user is authenticated
  isAuthenticated() {
    const token = localStorage.getItem('access_token');
    const userId = localStorage.getItem('user_id');
    return !!(token && userId);
  }

  // Get current user data
  getCurrentUser() {
    if (!this.isAuthenticated()) {
      return null;
    }

    return {
      user_id: localStorage.getItem('user_id'),
      email: localStorage.getItem('email'),
      full_name: localStorage.getItem('full_name'),
      access_token: localStorage.getItem('access_token')
    };
  }

  // Logout user
  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_id');
    localStorage.removeItem('email');
    localStorage.removeItem('full_name');
  }

  // Get user ID for tracking
  getUserId() {
    return localStorage.getItem('user_id');
  }
}

// Usage
const authService = new AuthService();

// Check authentication status
if (authService.isAuthenticated()) {
  const user = authService.getCurrentUser();
  console.log(`Welcome ${user.full_name}!`);
  console.log(`User ID for tracking: ${user.user_id}`);
} else {
  // Redirect to login
  window.location.href = '/login';
}
```

### React Example

#### Auth Context
```jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('access_token');
    const userId = localStorage.getItem('user_id');
    
    if (token && userId) {
      setUser({
        user_id: localStorage.getItem('user_id'),
        email: localStorage.getItem('email'),
        full_name: localStorage.getItem('full_name'),
        access_token: token
      });
    }
    
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await fetch('http://127.0.0.1:8000/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      const error = await response.json();
      
      // Throw specific error messages for UI handling
      if (response.status === 404) {
        throw new Error('email_not_found|No account found with this email address. Please check your email or sign up.');
      } else if (response.status === 401) {
        throw new Error('incorrect_password|Incorrect password. Please try again.');
      } else {
        throw new Error(`general|${error.detail || 'Login failed'}`);
      }
    }

    const data = await response.json();
    
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('user_id', data.user_id);
    localStorage.setItem('email', data.email);
    localStorage.setItem('full_name', data.full_name);
    
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  const signup = async (email, password, fullName) => {
    const response = await fetch('http://127.0.0.1:8000/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password,
        full_name: fullName
      })
    });

    if (!response.ok) {
      throw new Error('Signup failed');
    }

    const data = await response.json();
    
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('user_id', data.user_id);
    localStorage.setItem('email', data.email);
    localStorage.setItem('full_name', data.full_name);
    
    setUser(data);
    return data;
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      signup,
      loading,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};
```

---

## User Tracking & Personalization

### Using user_id for Tracking
The API provides a unique `user_id` (MongoDB ObjectId) for each user. Use this for:

#### 1. Activity Tracking
```javascript
const trackUserActivity = async (activity, data) => {
  const userId = localStorage.getItem('user_id');
  
  // Send to your analytics endpoint
  await fetch('/api/track-activity', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      user_id: userId,
      activity,
      data,
      timestamp: new Date().toISOString()
    })
  });
};

// Usage examples
trackUserActivity('page_view', { page: '/dashboard' });
trackUserActivity('button_click', { button: 'upgrade_plan' });
trackUserActivity('form_submit', { form: 'contact_form' });
```

#### 2. Personalized Content
```javascript
const getPersonalizedContent = async () => {
  const userId = localStorage.getItem('user_id');
  
  const response = await fetch(`/api/personalized-content/${userId}`, {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('access_token')}`
    }
  });
  
  return await response.json();
};
```

#### 3. User Preferences
```javascript
const saveUserPreference = async (key, value) => {
  const userId = localStorage.getItem('user_id');
  
  await fetch('/api/user-preferences', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      user_id: userId,
      key,
      value
    })
  });
};
```

---

## Error Handling

### Common Error Responses

| Status Code | Description | Response |
|-------------|-------------|----------|
| 400 | Bad Request | `{"detail": "Email already registered"}` |
| 401 | Unauthorized/Wrong Password | `{"detail": "Incorrect password. Please try again."}` |
| 404 | Email Not Found | `{"detail": "No account found with this email address. Please check your email or sign up."}` |
| 422 | Validation Error | `{"detail": [{"type": "value_error", "loc": ["body", "password"], "msg": "Password too short"}]}` |
| 500 | Server Error | `{"detail": "Internal server error: ..."}` |

### Frontend Error Handling
```javascript
const handleApiError = (error, response) => {
  switch (response.status) {
    case 400:
      return 'Invalid request. Please check your input.';
    case 401:
      // Handle specific auth errors
      if (error.detail.includes('password')) {
        return 'Incorrect password. Please try again.';
      }
      // For other 401 errors (token issues)
      localStorage.clear();
      window.location.href = '/login';
      return 'Please log in again.';
    case 404:
      // Handle email not found
      if (error.detail.includes('email')) {
        return 'No account found with this email address. Please check your email or sign up.';
      }
      return 'Resource not found.';
    case 422:
      // Handle validation errors
      if (error.detail && Array.isArray(error.detail)) {
        return error.detail.map(err => err.msg).join(', ');
      }
      return 'Please check your input.';
    case 500:
      return 'Server error. Please try again later.';
    default:
      return error.detail || 'An unexpected error occurred.';
  }
};
```

---

## Security Considerations

### 1. Token Storage
- **Development**: localStorage is acceptable
- **Production**: Consider using httpOnly cookies or secure storage

### 2. Token Expiration
- Tokens expire after 24 hours (configurable)
- Implement automatic logout on token expiry
- Consider implementing refresh tokens for better UX

### 3. HTTPS
- Always use HTTPS in production
- Current CORS settings allow all origins (change for production)

### 4. Password Security
- Minimum 7 characters required
- Passwords are hashed with SHA256 + bcrypt
- Consider implementing password strength requirements

---

## Environment Configuration

### Development
```
API_BASE_URL=http://127.0.0.1:8000
```

### Production
```
API_BASE_URL=https://yourdomain.com/api
```

Update CORS settings in production to only allow your frontend domain.

---

## Interactive API Documentation

Visit `http://127.0.0.1:8000/docs` for Swagger UI documentation with interactive testing.

---

## Support

For questions or issues:
1. Check the server logs for detailed error messages
2. Verify your request format matches the examples
3. Ensure proper authentication headers are included
4. Test with the interactive documentation first