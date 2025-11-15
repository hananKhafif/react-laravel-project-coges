# API Integration Guide

## Setup Overview

The frontend is configured with **Axios** for making HTTP requests to the Laravel backend API with support for **Sanctum** authentication and **CSRF protection**.

## Environment Configuration

### Development (.env.local)
```
VITE_API_URL=http://localhost:8000
```

### Production (.env)
```
VITE_API_URL=http://localhost:8000
```

Update `VITE_API_URL` to match your backend URL in different environments.

## Axios Client Configuration

**File:** `src/api/axiosClient.js`

### Features:
- ✅ Base URL from environment variables
- ✅ Credentials included (for Sanctum/session-based auth)
- ✅ CSRF token handling (reads from meta tag)
- ✅ JWT token support (reads from localStorage)
- ✅ Request/Response interceptors
- ✅ Global error handling (401, 403, 404, 500)
- ✅ Auto-redirect to login on 401

### Usage:
```javascript
import axiosClient from '../api/axiosClient'

// Make requests
const response = await axiosClient.get('/api/endpoint')
const data = response.data
```

## API Functions

**File:** `src/api/index.js`

Pre-built functions for all major endpoints:

### Test API
```javascript
import { testApi } from '../api'

const response = await testApi() // GET /api/test
```

### Authentication
```javascript
import { loginApi, logoutApi } from '../api'

await loginApi({ email: 'user@example.com', password: '...' })
await logoutApi()
```

### Employees
```javascript
import { 
  getEmployees, 
  getEmployee, 
  createEmployee, 
  updateEmployee, 
  deleteEmployee 
} from '../api'

const employees = await getEmployees() // GET /api/employees
const emp = await getEmployee(1)        // GET /api/employees/1
await createEmployee(data)              // POST /api/employees
await updateEmployee(1, data)           // PUT /api/employees/1
await deleteEmployee(1)                 // DELETE /api/employees/1
```

### Leaves/Conges
```javascript
import { 
  getLeaves, 
  createLeave, 
  updateLeaveStatus, 
  cancelLeave 
} from '../api'

const leaves = await getLeaves()
await createLeave(data)
await updateLeaveStatus(1, 'approved')
await cancelLeave(1)
```

### Departments
```javascript
import { 
  getDepartments, 
  createDepartment, 
  updateDepartment, 
  deleteDepartment 
} from '../api'

const depts = await getDepartments()
await createDepartment(data)
```

### Holidays
```javascript
import { getHolidays, createHoliday, updateHoliday, deleteHoliday } from '../api'
```

### Reports
```javascript
import { getRapports, createRapport, deleteRapport } from '../api'
```

### Notifications
```javascript
import { getNotifications, markAllNotificationsAsRead } from '../api'
```

## API Test Component

**File:** `src/components/shared/ApiTest.tsx`

Displays backend connectivity status on the home page:
- Shows loading spinner while connecting
- Displays green success card if backend responds
- Shows red error card if backend is unreachable
- Shows actual response data in JSON format
- Includes retry button

## Backend API Routes

**File:** `routes/api.php` (Laravel)

### Public Routes
- `GET /api/test` - Test endpoint (no auth required)

### Protected Routes (require `auth:sanctum`)
- `GET /api/user` - Get current authenticated user

### TODO: Implement these endpoints
- `GET /api/employees` - List employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/{id}` - Update employee
- `DELETE /api/employees/{id}` - Delete employee
- `GET /api/conges` - List leaves
- `POST /api/conges` - Create leave request
- `PUT /api/conges/{id}/status` - Update leave status
- `DELETE /api/conges/{id}` - Delete leave
- ... (and other CRUD endpoints)

## Error Handling

The Axios client automatically handles:

| Status | Action |
|--------|--------|
| 401 | Redirect to login, clear auth token |
| 403 | Log warning, deny access |
| 404 | Log warning, resource not found |
| 500 | Log error, server error |

Custom error handling in components:
```javascript
try {
  const data = await getEmployees()
} catch (error) {
  console.error('Error:', error.message)
  console.error('Response:', error.response?.data)
}
```

## Authentication Methods

### Session-based (Laravel Session / Sanctum)
Cookies are automatically sent with `withCredentials: true`

### JWT Token-based
Store token in localStorage:
```javascript
localStorage.setItem('auth_token', token)
// Axios will automatically add: Authorization: Bearer {token}
```

Remove token on logout:
```javascript
localStorage.removeItem('auth_token')
```

## CSRF Protection

Axios reads CSRF token from meta tag:
```html
<meta name="csrf-token" content="...">
```

Add this to `frontend/index.html` if using session-based auth with Laravel.

Alternatively, use `X-CSRF-TOKEN` header via Sanctum.

## Testing API Connectivity

1. Visit http://localhost:5173 (frontend home page)
2. Look for the "🧪 API Connectivity Test" card
3. It shows:
   - Backend URL being used
   - Connection status (loading/success/error)
   - Actual response from `/api/test` endpoint

## Common Issues & Solutions

### Issue: CORS errors
**Solution:** Make sure Laravel backend has CORS middleware enabled and frontend URL is whitelisted

### Issue: 401 Unauthorized
**Solution:** Ensure user is authenticated and CSRF/auth token is properly sent

### Issue: "Cannot find module" errors
**Solution:** Check import paths match actual file names (case-sensitive on Linux/Mac)

### Issue: 404 Not Found
**Solution:** Verify backend routes exist in `routes/api.php`

## Next Steps

1. ✅ Axios client configured
2. ✅ API functions created
3. ✅ Test component displays backend response
4. ⏳ Implement CRUD endpoints in Laravel (backend)
5. ⏳ Connect React components to API functions
6. ⏳ Add loading states and error handling to pages
7. ⏳ Implement authentication flow
