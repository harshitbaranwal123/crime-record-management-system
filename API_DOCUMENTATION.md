# Crime Record Management System - API Documentation

**Base URL**: `http://localhost:5000/api`

**Content-Type**: `application/json`

---

## Authentication API

### 1. Register User

**Endpoint**: `POST /auth/register`

**Request**:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@police.gov",
  "password": "SecurePassword123!",
  "role": "officer",
  "badge_number": "PO-001",
  "department": "patrol"
}
```

**Response** (201):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@police.gov",
      "role": "officer",
      "badge_number": "PO-001"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 2. Login

**Endpoint**: `POST /auth/login`

**Request**:
```json
{
  "email": "john@police.gov",
  "password": "SecurePassword123!"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@police.gov",
      "role": "officer",
      "badge_number": "PO-001"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 3. Refresh Token

**Endpoint**: `POST /auth/refresh-token`

**Request**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 4. Get Current User

**Endpoint**: `GET /auth/me`

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@police.gov",
      "role": "officer",
      "badge_number": "PO-001",
      "department": "patrol",
      "phone": "9876543210"
    }
  }
}
```

---

### 5. Update Profile

**Endpoint**: `PUT /auth/profile`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "9876543210",
  "avatar": "https://example.com/avatar.jpg"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "user": { /* updated user object */ }
  }
}
```

---

### 6. Change Password

**Endpoint**: `POST /auth/change-password`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewPassword456!",
  "confirmPassword": "NewPassword456!"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

---

## FIR Management API

### 7. Create FIR

**Endpoint**: `POST /firs`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "station": "Central Police Station",
  "complaint_date": "2024-01-15",
  "complaint_time": "14:30",
  "complainant_name": "Rajesh Kumar",
  "complainant_contact": "9876543210",
  "complainant_address": "123 Main Street, Delhi",
  "crime_type": "theft",
  "crime_category": "ipc",
  "ipc_sections": ["379", "380"],
  "crime_description": "Theft of electronic items from residence",
  "crime_location": {
    "address": "123 Main Street, Delhi",
    "latitude": 28.7041,
    "longitude": 77.1025,
    "area": "Central Delhi"
  },
  "accused": [
    {
      "name": "Unknown Male",
      "alias": "The Shadow",
      "age": 25,
      "address": "Unknown"
    }
  ],
  "witnesses": [
    {
      "name": "Priya Singh",
      "contact": "9876543211",
      "address": "124 Main Street",
      "statement": "I saw a man running away with electronics"
    }
  ]
}
```

**Response** (201):
```json
{
  "success": true,
  "message": "FIR created successfully",
  "data": {
    "fir": {
      "_id": "507f1f77bcf86cd799439011",
      "fir_number": "FIR-CPD-1705326600000-a1b2c3d",
      "station": "Central Police Station",
      "status": "pending",
      "priority": "medium",
      "createdAt": "2024-01-15T10:10:00Z"
    }
  }
}
```

---

### 8. Get All FIRs

**Endpoint**: `GET /firs?page=1&limit=20&status=pending&crime_type=theft`

**Headers**: `Authorization: Bearer <token>`

**Query Parameters**:
- `page` (default: 1)
- `limit` (default: 20)
- `status` (pending, under_investigation, completed, closed, dismissed)
- `crime_type` (theft, robbery, assault, etc.)
- `station` (Police station name)
- `priority` (low, medium, high, critical)
- `sort` (e.g., -createdAt)

**Response** (200):
```json
{
  "success": true,
  "data": {
    "firs": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "fir_number": "FIR-CPD-1705326600000-a1b2c3d",
        "station": "Central Police Station",
        "status": "pending",
        "crime_type": "theft",
        "complainant_name": "Rajesh Kumar",
        "createdAt": "2024-01-15T10:10:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "pages": 8
    }
  }
}
```

---

### 9. Get FIR by ID

**Endpoint**: `GET /firs/:firId`

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "success": true,
  "data": {
    "fir": {
      "_id": "507f1f77bcf86cd799439011",
      "fir_number": "FIR-CPD-1705326600000-a1b2c3d",
      "station": "Central Police Station",
      "status": "under_investigation",
      "crime_type": "theft",
      "crime_description": "Theft of electronic items",
      "assigned_to": {
        "id": "507f1f77bcf86cd799439012",
        "firstName": "John",
        "lastName": "Doe",
        "badge_number": "PO-001"
      },
      "evidence": [
        {
          "_id": "507f1f77bcf86cd799439013",
          "evidence_id": "EV-001",
          "type": "photo",
          "description": "Crime scene photos"
        }
      ],
      "case_status_updates": [
        {
          "status": "under_investigation",
          "date": "2024-01-15T12:00:00Z",
          "notes": "Started preliminary investigation",
          "updated_by": { "firstName": "John", "lastName": "Doe" }
        }
      ]
    }
  }
}
```

---

### 10. Search FIR by Number

**Endpoint**: `GET /firs/search?fir_number=FIR-CPD-1705326600000-a1b2c3d`

**Headers**: `Authorization: Bearer <token>`

---

### 11. Update FIR

**Endpoint**: `PUT /firs/:firId`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "crime_description": "Updated description",
  "priority": "high",
  "remarks": "New information received"
}
```

---

### 12. Assign FIR to Officer

**Endpoint**: `POST /firs/:firId/assign`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "officer_id": "507f1f77bcf86cd799439012"
}
```

---

### 13. Update FIR Status

**Endpoint**: `PUT /firs/:firId/status`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "status": "completed",
  "notes": "Case solved, accused arrested"
}
```

---

### 14. Add Witness

**Endpoint**: `POST /firs/:firId/witness`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "name": "Priya Singh",
  "contact": "9876543211",
  "address": "124 Main Street",
  "statement": "I saw the perpetrator"
}
```

---

### 15. Get FIR Statistics

**Endpoint**: `GET /firs/stats`

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "success": true,
  "data": {
    "overall": {
      "total": 450,
      "pending": 120,
      "under_investigation": 150,
      "completed": 150,
      "closed": 30
    },
    "by_crime_type": [
      { "_id": "theft", "count": 180 },
      { "_id": "robbery", "count": 120 },
      { "_id": "assault", "count": 90 }
    ]
  }
}
```

---

## Criminal Records API

### 16. Create Criminal Record

**Endpoint**: `POST /criminals`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "name": "Ravi Singh",
  "aliases": ["Black Eye Ravi", "Ravi the Thief"],
  "age": 35,
  "dob": "1988-05-15",
  "gender": "male",
  "identification": {
    "aadhar": "123456789012",
    "pan": "ABCDE1234F"
  },
  "physical_description": {
    "height": "5'10\"",
    "build": "athletic",
    "complexion": "dark",
    "distinguishing_marks": "Scar on left cheek"
  },
  "address": {
    "current": "New Delhi",
    "permanent": "Lucknow"
  },
  "risk_level": "high",
  "is_wanted": true,
  "wanted_reason": "Multiple theft cases"
}
```

---

### 17. Get All Criminals

**Endpoint**: `GET /criminals?page=1&limit=20&risk_level=high&is_wanted=true`

**Headers**: `Authorization: Bearer <token>`

---

### 18. Get Criminal Profile

**Endpoint**: `GET /criminals/:criminalId`

**Headers**: `Authorization: Bearer <token>`

---

### 19. Update Criminal Record

**Endpoint**: `PUT /criminals/:criminalId`

**Headers**: `Authorization: Bearer <token>`

---

## Complaint Management API

### 20. Submit Complaint

**Endpoint**: `POST /complaints`

**Request** (No auth required for public complaints):
```json
{
  "type": "crime_report",
  "title": "Suspicious Activity",
  "description": "I saw suspicious activity near the bank",
  "complainant": {
    "name": "Anonymous",
    "is_anonymous": true
  },
  "location": "Main Street Bank",
  "incident_date": "2024-01-15",
  "category": "theft_attempt"
}
```

---

### 21. Get All Complaints

**Endpoint**: `GET /complaints?page=1&limit=20&status=submitted`

**Headers**: `Authorization: Bearer <token>`

---

### 22. Get Complaint Status

**Endpoint**: `GET /complaints/:complaintId`

**Response**:
```json
{
  "success": true,
  "data": {
    "complaint": {
      "_id": "507f1f77bcf86cd799439011",
      "complaint_id": "COMP-2024-001",
      "type": "crime_report",
      "title": "Suspicious Activity",
      "status": "under_review",
      "createdAt": "2024-01-15T10:10:00Z"
    }
  }
}
```

---

## Investigation Tracking API

### 23. Create Investigation

**Endpoint**: `POST /investigations`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "fir_id": "507f1f77bcf86cd799439011",
  "lead_investigator": "507f1f77bcf86cd799439012",
  "team_members": ["507f1f77bcf86cd799439013"],
  "investigation_plan": "Detailed investigation plan here",
  "priority": "high"
}
```

---

### 24. Update Investigation Progress

**Endpoint**: `PUT /investigations/:investigationId/progress`

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "update": "Found CCTV footage from nearby shop",
  "status": "ongoing"
}
```

---

## Analytics API

### 25. Get Crime Statistics

**Endpoint**: `GET /analytics/crime-stats?period=monthly&year=2024`

**Headers**: `Authorization: Bearer <token>`

**Response**:
```json
{
  "success": true,
  "data": {
    "crime_trends": [
      { "month": "January", "count": 150, "trend": "up" },
      { "month": "February", "count": 130, "trend": "down" }
    ],
    "by_location": [
      { "area": "Central Delhi", "count": 95 },
      { "area": "East Delhi", "count": 55 }
    ]
  }
}
```

---

### 26. Generate Report

**Endpoint**: `GET /reports/download?type=crime_analysis&format=pdf`

**Headers**: `Authorization: Bearer <token>`

**Response**: PDF file download

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Missing required fields"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": "You do not have permission to access this resource"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "FIR not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": {
    "code": "ERROR",
    "message": "Internal Server Error"
  }
}
```

---

## WebSocket Events (Real-time)

### Connect
```javascript
const socket = io('http://localhost:5000');
```

### Listen to Events
```javascript
// New FIR filed
socket.on('new_fir', (data) => {
  console.log('New FIR:', data);
});

// FIR status updated
socket.on('fir_status_updated', (data) => {
  console.log('Status updated:', data);
});

// Investigation progress
socket.on('investigation_progress', (data) => {
  console.log('Progress update:', data);
});
```

---

## Rate Limiting

- General endpoints: 100 requests per 15 minutes
- Auth endpoints: 5 requests per 15 minutes
- File upload: 10 requests per hour

---

## Testing with cURL

```bash
# Get token
TOKEN=$(curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@police.gov","password":"Admin@12345"}' \
  | jq -r '.data.token')

# Use token
curl -X GET http://localhost:5000/api/firs \
  -H "Authorization: Bearer $TOKEN"
```

---

## Postman Collection

Import the provided Postman collection for easy API testing:

1. Open Postman
2. Click "Import"
3. Select `CRMS-API.postman_collection.json`
4. Set variables: `{{base_url}}`, `{{token}}`

---

**Last Updated**: January 2024
**API Version**: 1.0.0
