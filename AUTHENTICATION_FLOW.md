# Authentication & Token Refresh Implementation

## 🎯 Overview

This document describes the production-ready authentication flow with automatic token refresh and 401 error handling implemented in this application.

## 🔐 Key Features

1. **Silent Token Renewal** - Proactive token refresh 5 minutes before expiration
2. **401 Error Handling** - Automatic retry after token refresh on 401 responses
3. **Request Queuing** - Multiple concurrent requests wait for a single refresh operation
4. **Race Condition Prevention** - Mutex pattern prevents concurrent refresh attempts
5. **Graceful Logout** - Automatic signout when refresh token expires

## 🏗️ Architecture

### Components

```
┌─────────────────┐
│   Client App    │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────────────────┐
│             HTTP Service (Axios)                     │
│  ┌──────────────────────────────────────────────┐  │
│  │  Request Interceptor                         │  │
│  │  • Attach access token from session          │  │
│  │  • Add language headers                      │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  Response Interceptor                        │  │
│  │  • Detect 401 errors                         │  │
│  │  • Trigger token refresh                     │  │
│  │  • Retry original request                    │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────┐
│             NextAuth (auth.ts)                       │
│  ┌──────────────────────────────────────────────┐  │
│  │  JWT Callback                                │  │
│  │  • Check token expiration (5min buffer)      │  │
│  │  • Call refresh token API                    │  │
│  │  • Update session with new tokens            │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  Session Callback                            │  │
│  │  • Return session with access token          │  │
│  │  • Handle refresh errors                     │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────┐
│              Backend API                             │
│  • Validate access token                            │
│  • Return 401 if token invalid/expired              │
│  • Refresh token endpoint                           │
└─────────────────────────────────────────────────────┘
```

## 📊 Flow Diagrams

### Silent Token Renewal Flow

```
User Action → API Request
                   │
                   ▼
         [NextAuth JWT Callback]
                   │
                   ▼
         Token Expiring Soon? ────No──→ Use Current Token
                   │
                   Yes
                   │
                   ▼
         [Refresh Mutex Check]
                   │
          ┌────────┴────────┐
          │                 │
     In Progress?      Not Running
          │                 │
    Wait for Result    Start Refresh
          │                 │
          └────────┬────────┘
                   │
                   ▼
         Call Refresh Token API
                   │
          ┌────────┴────────┐
          │                 │
       Success           Failure
          │                 │
    Update Tokens    Mark as Error
          │                 │
          └────────┬────────┘
                   │
                   ▼
            Continue Request
```

### 401 Error Handling Flow

```
API Request → Backend
                   │
                   ▼
            [401 Response]
                   │
                   ▼
         [HTTP Interceptor]
                   │
                   ▼
         Already Retried? ────Yes──→ Throw Error
                   │
                   No
                   │
                   ▼
         [Token Refresh Logic]
                   │
          ┌────────┴────────┐
          │                 │
     Refresh Queue     First Request
     (Wait)                 │
          │            Call Refresh API
          │                 │
          │        ┌────────┴────────┐
          │        │                 │
          │     Success           Failure
          │        │                 │
          │   New Token         Sign Out User
          │        │                 │
          └────────┴─────────────────┘
                   │
          ┌────────┴────────┐
          │                 │
       Success           Failure
          │                 │
    Retry Request    Redirect to Login
          │
          ▼
    Return Response
```

## 🔧 Implementation Details

### 1. Silent Token Renewal (auth.ts)

**Location**: `/src/auth.ts`

**Key Features**:

- **5-minute buffer**: Refreshes token 5 minutes before actual expiration
- **Mutex pattern**: Prevents concurrent refresh attempts
- **Cooldown period**: 1-second cooldown between refresh operations
- **Graceful degradation**: Returns error token if refresh fails

**Code Snippet**:

```typescript
// Check if token needs refresh (5-minute buffer)
const bufferMs = 5 * 60 * 1000;
const shouldRefresh = Date.now() >= (token.accessTokenExpires ?? 0) - bufferMs;

if (!shouldRefresh) {
  return token; // Token still valid
}

// Refresh token with mutex protection
return refreshAccessToken(token);
```

### 2. 401 Error Handling (http-service.ts)

**Location**: `/src/core/http-service/http-service.ts`

**Key Features**:

- **Request queuing**: Multiple 401s trigger single refresh
- **Automatic retry**: Failed requests automatically retry with new token
- **Retry prevention**: `_retry` flag prevents infinite loops
- **Clean signout**: Failed refresh triggers proper logout

**Code Snippet**:

```typescript
// Response interceptor catches 401
if (statusCode === 401 && !originalRequest.skipAuth) {
  return handle401Error(error, originalRequest);
}

// handle401Error function
async function handle401Error(error, config) {
  if (config._retry) {
    throw error; // Already retried, give up
  }

  config._retry = true;
  const newToken = await refreshAccessToken();

  // Update header and retry
  config.headers.set("Authorization", `Bearer ${newToken}`);
  return await httpService(config);
}
```

### 3. Request Queue Pattern

**Purpose**: Prevent multiple concurrent refresh operations

**Implementation**:

```typescript
let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;
let failedQueue: Array<{
  resolve: (token: string | null) => void;
  reject: (error: unknown) => void;
}> = [];

async function refreshAccessToken() {
  // If refresh already in progress, queue this request
  if (isRefreshing && refreshPromise) {
    return new Promise((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    });
  }

  isRefreshing = true;
  // ... perform refresh ...
  processQueue(null, newToken); // Process queued requests
}
```

## 🛡️ Error Handling

### Scenarios Covered

1. **Token Expired During Request**

   - ✅ Detected by 401 response
   - ✅ Automatic refresh triggered
   - ✅ Request retried with new token

2. **Refresh Token Expired**

   - ✅ Refresh API returns error
   - ✅ User signed out automatically
   - ✅ Redirected to login with error message

3. **Multiple Concurrent Requests**

   - ✅ Single refresh operation
   - ✅ Other requests queued
   - ✅ All requests proceed after refresh

4. **Network Failure During Refresh**
   - ✅ Error caught and logged
   - ✅ User signed out
   - ✅ Graceful redirect to login

### Error Messages

- `session_expired` - Refresh token expired or invalid
- `r=redirect` - Session expired, need to re-authenticate

## 🎨 Configuration

### Timing Constants

```typescript
// auth.ts
const REFRESH_COOLDOWN_MS = 1000; // 1 second between refreshes

// JWT callback
const bufferMs = 5 * 60 * 1000; // 5 minutes buffer before expiration
```

### Session Configuration

```typescript
session: {
  strategy: "jwt",
  maxAge: 30 * 24 * 60 * 60, // 30 days
}
```

## 🧪 Testing Checklist

- [ ] Normal request with valid token succeeds
- [ ] Token refreshed automatically before expiration
- [ ] 401 error triggers refresh and retry
- [ ] Multiple concurrent 401s trigger single refresh
- [ ] Failed refresh triggers logout and redirect
- [ ] User stays logged in during active session
- [ ] Expired refresh token logs user out
- [ ] Network errors handled gracefully
- [ ] Locale preserved in redirects

## 🔍 Monitoring & Debugging

### Console Logs

The implementation includes strategic console logs for debugging:

```typescript
// Token refresh started
"🔄 Attempting to refresh access token via API...";

// Token refresh successful
"✅ Token refreshed successfully";

// 401 detected
"🔑 401 detected, attempting token refresh...";

// Retry succeeded
"✅ Token refreshed, retrying original request";

// Refresh failed
"❌ Token refresh failed, signing out user:";
```

### Recommended Monitoring

1. **Track Token Refresh Rate**

   - Monitor how often tokens are refreshed
   - Alert if refresh rate is unusually high

2. **Track 401 Response Rate**

   - Monitor 401 responses
   - Alert if spike in 401s (possible token issues)

3. **Track Failed Refresh Attempts**

   - Monitor failed refresh operations
   - Alert if users frequently logged out

4. **Session Duration**
   - Track average session duration
   - Identify users with frequent re-authentications

## 🚀 Best Practices

1. **Never Expose Tokens**

   - Tokens only in httpOnly cookies (NextAuth handles this)
   - Never log full token values

2. **Secure API Endpoints**

   - Always validate tokens on backend
   - Check token expiration server-side

3. **Handle Edge Cases**

   - Offline scenarios
   - Clock skew between client/server
   - Rapid logout/login cycles

4. **Performance**
   - Minimize refresh operations
   - Use proper caching strategies
   - Avoid redundant token checks

## 📝 API Requirements

### Refresh Token Endpoint

**Endpoint**: `POST /auth/api/v1/auth/international-student/refresh-token`

**Request**:

```json
{
  "refreshToken": "string"
}
```

**Response (Success - 200)**:

```json
{
  "token": "new_access_token",
  "refreshToken": "new_refresh_token",
  "expiresIn": 3600,
  "refreshExpiresIn": 2592000
}
```

**Response (Error - 401)**:

```json
{
  "message": "Invalid or expired refresh token"
}
```

## 🔗 Related Files

- `/src/auth.ts` - NextAuth configuration with refresh logic
- `/src/auth.config.ts` - NextAuth base configuration
- `/src/middleware.ts` - Route protection and session validation
- `/src/core/http-service/http-service.ts` - Axios interceptors with 401 handling
- `/src/core/http-service/http-error-strategies.ts` - Error handling strategies
- `/src/lib/getLocaleFromCookies.ts` - Locale management (client & server)

## 🆘 Troubleshooting

### Issue: User logged out unexpectedly

**Possible Causes**:

- Refresh token expired
- Backend refresh API failing
- Clock skew between client/server

**Solution**:

1. Check browser console for error messages
2. Verify refresh token API is working
3. Check token expiration times

### Issue: Multiple refresh calls

**Possible Causes**:

- Mutex not working correctly
- Multiple tabs/windows open

**Solution**:

1. Verify single refresh operation per session
2. Consider implementing cross-tab synchronization

### Issue: 401 errors not handled

**Possible Causes**:

- Request has `skipAuth: true` flag
- Error handler mapping incorrect

**Solution**:

1. Check if request should include auth
2. Verify 401 is not in `errorHandler` map

## 📊 Performance Metrics

**Expected Behavior**:

- Token refresh: < 500ms
- Request retry after refresh: < 100ms
- Total overhead for 401 + retry: < 1 second

## 🔒 Security Considerations

1. **Token Storage**

   - Access tokens: NextAuth session (httpOnly cookies)
   - Refresh tokens: NextAuth session (httpOnly cookies)
   - Never in localStorage/sessionStorage

2. **Token Transmission**

   - Always over HTTPS
   - Authorization header for API requests
   - Never in URL query parameters

3. **Token Validation**

   - Backend validates every request
   - Check expiration server-side
   - Verify token signature

4. **Refresh Token Rotation**
   - Backend returns new refresh token on refresh
   - Old refresh token invalidated
   - Prevents token reuse attacks

---

**Last Updated**: December 28, 2025  
**Version**: 1.0.0  
**Author**: GitHub Copilot
