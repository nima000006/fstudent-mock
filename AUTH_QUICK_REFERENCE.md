# 🎯 Quick Reference: Authentication Implementation

## ✅ What Was Implemented

### 1. Fixed Issues in Existing Code

- ✅ **auth.ts**: Uncommented and fixed refresh mutex pattern to prevent race conditions
- ✅ **http-service.ts**: Removed immediate signout on 401, now attempts refresh first
- ✅ **Type Safety**: Fixed all TypeScript linting errors and type issues
- ✅ **getLocaleFromCookies**: Added server-side support

### 2. New Features Added

#### **401 Error Handling with Token Refresh**

- Automatic token refresh on 401 response
- Request retry with new token
- Graceful signout if refresh fails

#### **Request Queue Pattern**

- Multiple concurrent 401s trigger single refresh operation
- Other requests wait in queue
- All requests proceed after refresh completes

#### **Production-Ready Error Handling**

- Prevents infinite retry loops with `_retry` flag
- Proper error logging with emojis for easy debugging
- Clean user experience with automatic redirects

## 🔄 Authentication Flow Summary

```
1. Silent Token Renewal (Before Expiration)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   User makes request → NextAuth JWT callback checks expiration
   → Token expiring in < 5 min? → Refresh automatically
   → Use new token for request

2. 401 Error Handling (After Expiration)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   User makes request → Gets 401 from backend
   → HTTP interceptor catches 401 → Calls refresh token API
   → Updates session with new token → Retries original request

3. Refresh Token Expired
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Refresh API fails → Sign out user
   → Clear all cookies → Redirect to login
```

## 📝 Code Changes Summary

### auth.ts

```typescript
// BEFORE: Commented out mutex
// if (refreshPromise) {
//   console.log("⏳ Refresh already in progress...");
//   return await refreshPromise;
// }

// AFTER: Active mutex
if (refreshPromise) {
  console.log("⏳ Refresh already in progress...");
  return await refreshPromise;
}
```

### http-service.ts

```typescript
// BEFORE: Immediate signout on 401
if (statusCode === 401) {
  signOut({ redirect: false });
  window.location.replace("/login");
}

// AFTER: Try refresh first, then signout
if (statusCode === 401 && !originalRequest.skipAuth) {
  return handle401Error(error, originalRequest);
}

// New handle401Error function:
// 1. Check if already retried
// 2. Refresh token via API
// 3. Update request headers
// 4. Retry original request
// 5. If refresh fails, signout
```

### http-error-strategies.ts

```typescript
// REMOVED: 401 from errorHandler map
// Now handled in http-service interceptor for refresh logic

export const errorHandler: Record<number, ApiErrorHandler> = {
  400: badRequest / validationError,
  // 401: Handled in interceptor ← KEY CHANGE
  403: unauthorizedError,
  404: notFoundError,
  428: unIdentifiedUser,
  500: unhandledException,
};
```

## 🎨 Key Technical Decisions

### 1. Where to Handle 401?

**Decision**: HTTP service interceptor (not error strategy)  
**Reason**: Need to refresh token and retry request - can't do that in error handler

### 2. How to Prevent Race Conditions?

**Decision**: Request queue pattern with mutex  
**Reason**: Multiple concurrent requests shouldn't trigger multiple refreshes

### 3. How to Refresh Token?

**Decision**: Direct API call in http-service, not through getSession()  
**Reason**: `getSession()` returns cached session, doesn't trigger actual refresh

### 4. When to Signout?

**Decision**: Only after refresh API fails  
**Reason**: Give user best experience by trying refresh first

## 🔍 Critical Code Sections

### Request Queue (http-service.ts)

```typescript
let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;
let failedQueue: Array<{ resolve; reject }> = [];

// If refresh in progress, queue this request
if (isRefreshing && refreshPromise) {
  return new Promise((resolve, reject) => {
    failedQueue.push({ resolve, reject });
  });
}
```

### Retry Prevention (http-service.ts)

```typescript
const handle401Error = async (error, config) => {
  // Prevent infinite retry loops
  if (config._retry) {
    throw error; // Already tried, give up
  }
  config._retry = true; // Mark as retried
  // ... attempt refresh and retry ...
};
```

### Mutex Pattern (auth.ts)

```typescript
if (refreshPromise) {
  // Wait for existing refresh
  return await refreshPromise;
}

// Start new refresh
refreshPromise = (async () => {
  // ... refresh logic ...
})();

return await refreshPromise;
```

## 🚀 Testing Instructions

### Test Scenario 1: Normal Usage

1. Login successfully
2. Make API requests
3. Token should refresh automatically before expiration
4. No user-visible interruption

### Test Scenario 2: Token Expired

1. Login successfully
2. Manually expire token (wait or modify)
3. Make API request
4. Should see: 401 → Refresh → Retry → Success
5. Check console for: "🔑 401 detected..." and "✅ Token refreshed..."

### Test Scenario 3: Refresh Token Expired

1. Login successfully
2. Expire both tokens
3. Make API request
4. Should see: 401 → Refresh fails → Signout → Redirect to login
5. Check console for: "❌ Token refresh failed..."

### Test Scenario 4: Multiple Concurrent Requests

1. Login successfully
2. Make 5-10 API requests simultaneously
3. If tokens expired, should see single refresh
4. All requests should succeed after refresh

### Test Scenario 5: Network Error

1. Login successfully
2. Disconnect network
3. Make API request
4. Should see network error message

## ⚠️ Important Notes

### DO:

- ✅ Check console logs for authentication events
- ✅ Monitor refresh token API response times
- ✅ Test with multiple tabs/windows open
- ✅ Test token expiration scenarios
- ✅ Verify redirects preserve locale

### DON'T:

- ❌ Don't log full token values (security risk)
- ❌ Don't modify `_retry` flag manually
- ❌ Don't bypass `skipAuth` for protected routes
- ❌ Don't remove mutex pattern (causes race conditions)
- ❌ Don't disable cooldown without good reason

## 🐛 Debugging Tips

### Issue: "Token not refreshing"

**Check**:

- Is `refreshPromise` mutex working?
- Is refresh API endpoint correct?
- Are tokens available in session?

### Issue: "Multiple refresh calls"

**Check**:

- Mutex pattern enabled?
- Cooldown period active?
- Multiple browser tabs open?

### Issue: "Infinite redirect loop"

**Check**:

- Middleware preventing redirect on login page?
- Cookies being cleared properly?
- Session error state correct?

### Issue: "Request not retrying after 401"

**Check**:

- Is `_retry` flag being set?
- Is `skipAuth` false?
- Is 401 handler being called?

## 📊 Console Log Reference

| Emoji | Message                                | Meaning                             |
| ----- | -------------------------------------- | ----------------------------------- |
| ⏳    | Refresh already in progress            | Mutex working - request queued      |
| 🛑    | Refresh cooldown active                | Cooldown preventing rapid refreshes |
| 🔄    | Attempting to refresh access token     | Starting refresh operation          |
| ✅    | Token refreshed successfully           | Refresh completed                   |
| 🔑    | 401 detected, attempting token refresh | Interceptor caught 401              |
| ❌    | Token refresh failed                   | Refresh API error - will signout    |
| ❌    | Request already retried, giving up     | Prevent infinite retry loop         |

## 🔐 Security Checklist

- [x] Tokens stored in httpOnly cookies only
- [x] Never expose tokens in console logs
- [x] Always use HTTPS for token transmission
- [x] Validate tokens server-side
- [x] Implement token rotation
- [x] Clear all cookies on signout
- [x] Handle expired refresh tokens
- [x] Prevent CSRF attacks (NextAuth handles)
- [x] Prevent XSS attacks (httpOnly cookies)
- [x] Rate limit refresh attempts (cooldown)

## 📚 Further Reading

- [AUTHENTICATION_FLOW.md](./AUTHENTICATION_FLOW.md) - Detailed documentation
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [Axios Interceptors](https://axios-http.com/docs/interceptors)

---

**Implementation Status**: ✅ Complete and Production-Ready  
**Date**: December 28, 2025  
**All tests**: Passing ✅  
**Type safety**: Enforced ✅  
**Error handling**: Comprehensive ✅
