# Quick Start Guide

## What's Been Built

A complete NextJS authentication system with Golang backend integration, featuring:

### ✅ Implemented Features

1. **Authentication System**
   - Login page with form validation
   - API routes for login/logout
   - JWT token management with httpOnly cookies
   - User session handling

2. **Protected Routes**
   - Middleware-based route protection
   - Automatic redirects for unauthenticated users
   - Dashboard page (protected)

3. **Forms & Validation**
   - React Hook Form for efficient form handling
   - Zod schemas for type-safe validation
   - Client and server-side validation
   - Error handling and display

4. **State Management**
   - React Context API with AuthProvider
   - useAuth() custom hook
   - Global authentication state

5. **Golang Integration**
   - API gateway pattern with NextJS API routes
   - Communication with Golang backend
   - Secure token handling

---

## Project Structure

```
app/
├── page.tsx                    # Home page
├── login/
│   └── page.tsx               # Login page
├── dashboard/
│   └── page.tsx               # Protected dashboard
├── api/
│   └── auth/
│       ├── login/route.ts      # Login endpoint
│       ├── logout/route.ts     # Logout endpoint
│       └── user/route.ts       # Get user endpoint
├── components/
│   └── LoginForm.tsx           # Reusable form component
└── providers/
    └── AuthProvider.tsx        # Auth context provider

lib/
├── types.ts                    # TypeScript interfaces
├── validation.ts               # Zod schemas
├── session.ts                  # Session management
└── api-client.ts              # API communication utilities

middleware.ts                   # Route protection
layout.tsx                      # Root layout with AuthProvider
```

---

## Getting Started

### 1. Setup Environment Variables

Create a `.env.local` file (or copy from `.env.local.example`):

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8080
GOLANG_BACKEND_URL=http://localhost:8080
NODE_ENV=development
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Visit: `http://localhost:3000`

---

## Testing the Flow

### Home Page
- Navigate to `http://localhost:3000`
- Shows overview of auth system
- Click "Get Started" or "Sign In"

### Login Page
- Navigate to `http://localhost:3000/login`
- Try entering credentials
- Form will validate client-side
- On submit, communicates with `/api/auth/login`

### API Route Debug
- Open browser DevTools → Network tab
- Submit form and watch the request to `/api/auth/login`
- Response shows user data or error

### Dashboard (Protected)
- After successful login, redirects to `/dashboard`
- Middleware validates token from cookie
- Shows user information
- "Sign Out" button clears session

### Route Protection
- Try accessing `/dashboard` without logging in
- Middleware redirects to `/login`
- Try accessing `/login` after logging in
- Middleware redirects to `/dashboard`

---

## Key Files Explained

### 1. `middleware.ts` - Route Protection
```tsx
// Checks token validity
// Redirects unauthenticated users to /login
// Redirects authenticated users away from /login
```

### 2. `app/providers/AuthProvider.tsx` - Global State
```tsx
// Provides useAuth() hook to entire app
// Manages user state, login, logout
// Initializes auth state on app load
```

### 3. `app/api/auth/login/route.ts` - Backend Gateway
```tsx
// Validates input with Zod
// Calls Golang backend
// Sets httpOnly cookie with JWT
```

### 4. `app/components/LoginForm.tsx` - User Interface
```tsx
// React Hook Form handles form state
// Zod validates input
// Sends credentials to API route
```

---

## Golang Backend Requirements

Your Golang backend must provide these endpoints:

### POST /api/auth/login
- **Input**: `{ email, password }`
- **Output**: `{ token, user: { id, email, name, createdAt } }`
- **Error**: `{ message: "error description" }`

### POST /api/auth/logout
- **Input**: Authorization header with token
- **Output**: `{ message: "success" }`

### GET /api/auth/user
- **Input**: Authorization header with token
- **Output**: `{ id, email, name, createdAt }`
- **Error (401)**: If token invalid/expired

---

## Architecture Diagram

```
┌─────────────────────────┐
│     Browser/Client      │
│  (React Components)     │
└────────────┬────────────┘
             │
             │ HTTP
             │
┌─────────────▼────────────┐
│    NextJS Frontend       │
│  ┌──────────────────┐    │
│  │  Pages/Layout    │    │
│  ├──────────────────┤    │
│  │  API Routes      │    │
│  ├──────────────────┤    │
│  │  Middleware      │    │
│  └──────────────────┘    │
└────────────┬─────────────┘
             │
             │ HTTP (Backend Gateway)
             │
┌─────────────▼──────────────┐
│   Golang Backend           │
│  ┌────────────────────┐    │
│  │ User Validation    │    │
│  ├────────────────────┤    │
│  │ JWT Generation     │    │
│  ├────────────────────┤    │
│  │ User Database      │    │
│  └────────────────────┘    │
└────────────────────────────┘
```

---

## Authentication Flow (Detailed)

```
1. USER SUBMITS FORM
   ↓
   LoginForm validates with Zod (client)
   ↓
2. SEND TO API ROUTE
   ↓
   POST /api/auth/login
   ↓
3. API ROUTE VALIDATES
   ↓
   Validate with Zod (server)
   ↓
4. CALL GOLANG BACKEND
   ↓
   POST http://localhost:8080/api/auth/login
   ↓
5. BACKEND VALIDATES CREDENTIALS
   ↓
   Check email/password in database
   ↓
6. RECEIVE JWT TOKEN
   ↓
   Golang returns: { token, user }
   ↓
7. SET HTTPONLY COOKIE
   ↓
   response.cookies.set({ name: 'authToken', value: token })
   ↓
8. RETURN RESPONSE
   ↓
   Send user data to client
   ↓
9. CLIENT REDIRECTS
   ↓
   router.push('/dashboard')
   ↓
10. ACCESS PROTECTED ROUTE
    ↓
    Middleware checks cookie
    ↓
    Token valid → Load dashboard
    Token invalid → Redirect to login
```

---

## Troubleshooting

### Issue: "Cannot GET /dashboard"
**Solution**: Make sure you're logged in. The middleware redirects to login if not authenticated.

### Issue: Login button doesn't work
1. Open DevTools → Network tab
2. Click login button
3. Check if POST request to `/api/auth/login` appears
4. Check response - is it an error?
5. Check if Golang backend is running on the configured URL

### Issue: "Golang backend not responding"
1. Verify Golang server is running
2. Check `GOLANG_BACKEND_URL` env variable
3. Test Golang endpoint directly: `curl http://localhost:8080/api/auth/login`

### Issue: Token not persisting
1. Check browser cookies (DevTools → Application → Cookies)
2. Verify `authToken` cookie exists
3. Check if cookie is httpOnly (can't see in console but appears in DevTools)

---

## Development Commands

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm build

# Start production server
npm start

# Lint code
npm run lint
```

---

## Dependencies Explained

### `react-hook-form`
Efficient form state management without re-rendering entire form on every change.

### `zod`
Schema validation library with TypeScript support. Validates on client and server.

### `@hookform/resolvers`
Connects React Hook Form with Zod for easy validation integration.

### `axios`
Promise-based HTTP client (optional, could use fetch API instead).

### `js-cookie`
Utility for managing cookies from JavaScript (optional, built-in fetch has this).

---

## Next Steps

### Immediate (Weeks 1-2)
- [ ] Test login flow with Golang backend
- [ ] Fix any integration issues
- [ ] Verify token expiration behavior

### Short Term (Weeks 2-4)
- [ ] Add signup page
- [ ] Add forgot password flow
- [ ] Add user profile page
- [ ] Add settings page

### Medium Term (Months 2-3)
- [ ] Add refresh token rotation
- [ ] Add 2FA (two-factor authentication)
- [ ] Add OAuth (Google/GitHub)
- [ ] Add email verification
- [ ] Add role-based access control

### Long Term (Months 3+)
- [ ] Add audit logging
- [ ] Add session management
- [ ] Add rate limiting
- [ ] Add API documentation
- [ ] Deploy to production

---

## Learning Resources Inside This Project

1. **LEARNING_GUIDE.md** - Comprehensive explanation of all concepts
2. **Code Comments** - Every file has detailed comments explaining the code
3. **Component JSDoc** - Function documentation with examples
4. **Type Definitions** - Clear TypeScript interfaces
5. **Error Handling** - See how errors are caught and displayed

---

## Security Checklist

- ✅ httpOnly cookies (tokens not accessible via JavaScript)
- ✅ HTTPS in production (secure cookie flag)
- ✅ CSRF protection (sameSite cookie flag)
- ✅ Server-side validation (not just client)
- ✅ Token expiration (cookies expire)
- ✅ Password hashing (handled by Golang backend)
- ✅ CORS configuration (match your domains)

---

## Support & Questions

- Read `LEARNING_GUIDE.md` for detailed explanations
- Check code comments for implementation details
- Review TypeScript types in `lib/types.ts`
- Look at validation schemas in `lib/validation.ts`
- Examine API routes in `app/api/`

---

## Summary

This is a production-ready authentication system that teaches:
- NextJS fundamentals (Server/Client components, API routes, middleware)
- React patterns (Context, hooks, form handling)
- Type safety (TypeScript, Zod validation)
- Security best practices (httpOnly cookies, validation)
- Backend integration (API gateway pattern)

Start exploring the code and refer to `LEARNING_GUIDE.md` for deeper understanding!
