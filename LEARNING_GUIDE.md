# NextJS Authentication with Golang Backend - Complete Guide

This project demonstrates modern NextJS authentication patterns integrated with a Golang backend. Below is a comprehensive guide explaining each concept.

---

## Table of Contents

1. [Project Architecture](#project-architecture)
2. [Key Concepts](#key-concepts)
3. [File Breakdown](#file-breakdown)
4. [Authentication Flow](#authentication-flow)
5. [NextJS Fundamentals](#nextjs-fundamentals)
6. [Security Best Practices](#security-best-practices)
7. [Integration with Golang Backend](#integration-with-golang-backend)

---

## Project Architecture

```
Frontend (NextJS)
    ├── Login Page (UI)
    ├── API Routes (Gateway)
    ├── Middleware (Route Protection)
    └── Auth Context (State Management)
            ↓
        Backend (Golang)
            ├── User Validation
            ├── JWT Token Generation
            └── User Database
```

### Three-Layer Architecture

1. **Client Layer**: React components handling UI and form submission
2. **API Route Layer**: NextJS API routes that validate input and communicate with Golang
3. **Backend Layer**: Golang server that validates credentials and manages users

---

## Key Concepts

### 1. Server Components vs Client Components

**Server Components** (default in NextJS App Router):
- Run only on the server
- Can access databases directly
- Cannot use hooks like `useState`, `useContext`
- Perfect for: layouts, pages that don't need interactivity

```tsx
// app/layout.tsx - This is a Server Component
export default function RootLayout({ children }) {
  return <html>...</html>;
}
```

**Client Components** (marked with 'use client'):
- Run in the browser
- Can use React hooks and state
- Cannot access backend directly
- Perfect for: forms, interactive elements, context providers

```tsx
// app/components/LoginForm.tsx - This is a Client Component
'use client';

import { useState } from 'react';

export function LoginForm() {
  const [email, setEmail] = useState('');
  // ...
}
```

### 2. API Routes

API routes are server-side endpoints under `/app/api/` that handle backend communication.

**Key Points:**
- Located in `app/api/` directory
- File path becomes the route (e.g., `app/api/auth/login/route.ts` → `POST /api/auth/login`)
- Can use Node.js libraries and environment variables
- Can directly communicate with Golang backend
- Return responses to the client

```tsx
// app/api/auth/login/route.ts
export const POST = async (request: NextRequest) => {
  const body = await request.json();
  
  // Validate input server-side
  // Call Golang backend
  // Set cookies
  
  return NextResponse.json({ success: true });
};
```

### 3. Middleware for Route Protection

Middleware runs on every request and can redirect or modify requests.

```tsx
// middleware.ts - Runs before every request
export function middleware(request: NextRequest) {
  const token = request.cookies.get('authToken');
  
  // If no token and accessing protected route, redirect to login
  if (!token && isProtectedRoute(pathname)) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
}
```

### 4. Context API for State Management

React Context provides global state without prop drilling.

```tsx
// AuthProvider wraps entire app
<AuthProvider>
  <RootLayout>
    {children}
  </RootLayout>
</AuthProvider>

// Any component can use the auth state
const { user, login, logout } = useAuth();
```

### 5. Form Validation with React Hook Form + Zod

**React Hook Form**: Lightweight form state management
**Zod**: TypeScript-first schema validation

```tsx
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(loginSchema),
});

const onSubmit = async (data) => {
  // data is already validated by Zod
  await fetch('/api/auth/login', { body: JSON.stringify(data) });
};
```

### 6. httpOnly Cookies for Session Management

Cookies with `httpOnly` flag cannot be accessed by JavaScript, making them more secure for storing sensitive tokens.

```tsx
response.cookies.set({
  name: 'authToken',
  value: token,
  httpOnly: true,      // Cannot be accessed by JavaScript
  secure: true,        // Only sent over HTTPS
  sameSite: 'lax',     // CSRF protection
  maxAge: 86400,       // 1 day
});
```

---

## File Breakdown

### Core Authentication Files

#### 1. `lib/types.ts`
**Purpose**: TypeScript interfaces for type safety

Defines the shape of:
- `User`: User data object
- `LoginRequest`: Login form data
- `LoginResponse`: Backend response
- `AuthContext`: Available context methods

#### 2. `lib/validation.ts`
**Purpose**: Input validation schemas

Uses Zod to define:
- `loginSchema`: Email and password validation
- `signupSchema`: Name, email, password validation with confirmation

Zod provides:
- Type safety with `z.infer<typeof schema>`
- Detailed error messages
- Runtime validation (works on client and server)

#### 3. `lib/session.ts`
**Purpose**: Session and token management

Functions:
- `setUserSession()`: Store user in localStorage
- `getUserSession()`: Retrieve cached user
- `clearSession()`: Clear all session data
- `validateToken()`: Validate JWT on server (simplified)
- `createAuthCookie()`: Format cookie for httpOnly storage

#### 4. `lib/api-client.ts`
**Purpose**: Centralized API communication (optional for this setup)

Features:
- Axios instance with base URL
- Response interceptors for handling 401s
- Error handling
- Methods for login, getUser, logout, refreshToken

### Pages and Routes

#### 5. `app/page.tsx`
**Purpose**: Home page with introduction

Shows:
- Navigation with login link
- Feature overview
- How the auth flow works
- Getting started guide

#### 6. `app/login/page.tsx`
**Purpose**: Login page (server component)

Renders:
- Form container
- Links to signup/forgot password
- Demo credentials

#### 7. `app/dashboard/page.tsx`
**Purpose**: Protected dashboard page (client component)

Features:
- Displays user information
- Logout button
- Protected route (redirected by middleware if not authenticated)
- Shows all NextJS concepts used in the project

### Components

#### 8. `app/components/LoginForm.tsx`
**Purpose**: Reusable login form component

Key features:
- Uses React Hook Form for efficient form handling
- Zod validation on client
- Handles loading and error states
- Sends credentials to `/api/auth/login`
- Redirects to dashboard on success

### API Routes

#### 9. `app/api/auth/login/route.ts`
**Purpose**: Handles login requests

Process:
1. Receives email and password
2. Validates with Zod schema
3. Calls Golang backend
4. Sets httpOnly cookie with JWT
5. Returns user data

#### 10. `app/api/auth/logout/route.ts`
**Purpose**: Handles logout requests

Process:
1. Gets token from cookies
2. Calls backend logout endpoint
3. Clears cookie

#### 11. `app/api/auth/user/route.ts`
**Purpose**: Gets current user information

Features:
- Validates token from cookie
- Calls backend /api/auth/user
- Protected - returns 401 if not authenticated

### Providers and Middleware

#### 12. `app/providers/AuthProvider.tsx`
**Purpose**: Global authentication context

Features:
- Initializes auth state on app load
- Provides `useAuth()` hook
- Manages user state, login, logout
- Wraps entire app

#### 13. `middleware.ts`
**Purpose**: Route protection and redirects

Features:
- Checks token validity
- Redirects unauthenticated users to `/login`
- Redirects authenticated users away from auth pages
- Runs on every request

#### 14. `app/layout.tsx`
**Purpose**: Root layout with AuthProvider

Wraps:
- All pages with AuthProvider
- Provides global fonts and styles
- Server component that includes AuthProvider as client component

---

## Authentication Flow

### Step 1: User visits login page
```
GET /login → Server renders login page with LoginForm component
```

### Step 2: User submits form
```
Client JavaScript handles form submission with React Hook Form
→ Validates with Zod schema (client-side validation)
→ POSTs to /api/auth/login
```

### Step 3: API Route receives request
```
POST /api/auth/login
→ Validates again with Zod (server-side validation)
→ Extracts email and password
```

### Step 4: API Route calls Golang backend
```
POST http://localhost:8080/api/auth/login
(with email and password)
→ Golang backend validates credentials against database
→ If valid: returns JWT token
→ If invalid: returns error message
```

### Step 5: NextJS sets httpOnly cookie
```
Response from Golang contains JWT token
→ NextJS sets cookie: authToken=<jwt_token>
→ Cookie is httpOnly (cannot be accessed by JavaScript)
→ Sent to client
```

### Step 6: Client redirects to dashboard
```
JavaScript receives response with user data
→ Redirects to /dashboard using router.push()
```

### Step 7: Access protected route
```
GET /dashboard
→ Middleware checks: Is authToken cookie present?
→ Middleware validates token
→ Token valid: page loads with user data
→ Token invalid: redirect to /login
```

### Step 8: Dashboard page loads
```
useAuth() hook fetches /api/auth/user
→ API route validates token and fetches from backend
→ User data displayed on page
```

---

## NextJS Fundamentals

### 1. App Router vs Pages Router
- **App Router** (used here): Modern approach with `app/` directory
- Supports Server and Client components
- Better performance and flexibility

### 2. File-based Routing
```
app/
├── layout.tsx → Wraps all pages
├── page.tsx → Route: /
├── login/
│   └── page.tsx → Route: /login
└── dashboard/
    └── page.tsx → Route: /dashboard
```

### 3. Dynamic Routes
```
app/users/[id]/page.tsx → Route: /users/:id

// Inside page component:
type Props = { params: Promise<{ id: string }> };
export default async function Page({ params }: Props) {
  const { id } = await params;
}
```

### 4. Server Actions (Optional Advanced)
```
// Can directly call backend from form without API route
async function login(formData) {
  'use server'; // Tells NextJS this runs on server
  
  const result = await callGolangBackend();
  return result;
}
```

### 5. Image Optimization
```
import Image from 'next/image';

<Image
  src="/logo.png"
  alt="Logo"
  width={100}
  height={100}
/>
// Automatically optimizes, resizes, lazy-loads
```

---

## Security Best Practices

### 1. httpOnly Cookies
✅ DO: Store JWT in httpOnly cookie
```tsx
response.cookies.set({
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
});
```

❌ DON'T: Store JWT in localStorage
```tsx
// Vulnerable to XSS attacks
localStorage.setItem('token', jwtToken);
```

### 2. Server-Side Validation
Always validate input on the server, not just client:
```tsx
// Client validation: good UX
const validation = loginSchema.safeParse(data);

// Server validation: security requirement
const validation = loginSchema.safeParse(body);
if (!validation.success) return error(400);
```

### 3. HTTPS in Production
```
secure: process.env.NODE_ENV === 'production'
// Ensures cookies only sent over HTTPS in production
```

### 4. CSRF Protection
```
sameSite: 'lax' // or 'strict'
// Prevents cross-site request forgery
```

### 5. Token Expiration
```
maxAge: 86400 * 7 // 7 days
// Tokens should expire and force re-authentication
```

### 6. Secure Logout
Always clear cookies on logout:
```tsx
response.cookies.set({
  name: 'authToken',
  value: '',
  maxAge: 0, // Immediately expires
});
```

---

## Integration with Golang Backend

### Expected Golang Endpoints

Your Golang backend should provide:

#### 1. POST /api/auth/login
```
Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (Success):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "123",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}

Response (Error):
{
  "message": "Invalid credentials"
}
```

#### 2. POST /api/auth/logout
```
Request:
Authorization: Bearer <token>

Response:
{
  "message": "Logged out successfully"
}
```

#### 3. GET /api/auth/user
```
Request:
Authorization: Bearer <token>

Response:
{
  "id": "123",
  "email": "user@example.com",
  "name": "John Doe",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### NextJS Configuration

Set environment variables:
```bash
# .env.local
GOLANG_BACKEND_URL=http://localhost:8080
NEXT_PUBLIC_API_URL=http://localhost:8080
```

---

## Running the Project

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Environment Variables
```bash
cp .env.local.example .env.local
# Edit .env.local with your Golang backend URL
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Access the App
```
http://localhost:3000
```

### 5. Test Login Flow
- Visit `/login`
- Enter credentials (must match Golang backend)
- Should redirect to `/dashboard` on success
- Should display user information

---

## Common Issues and Solutions

### Issue: "Not authenticated" on protected routes
**Cause**: Token cookie not being set or not sent with requests
**Solution**: 
- Check `withCredentials: true` in API calls
- Verify cookie is set with `Response.cookies.set()`
- Check cookie flags (httpOnly, secure, sameSite)

### Issue: Golang backend returns 404
**Cause**: Wrong URL or endpoint
**Solution**:
- Verify `GOLANG_BACKEND_URL` env variable
- Check Golang backend is running on correct port
- Check endpoint paths match exactly

### Issue: "CORS error" in browser
**Cause**: Golang backend not allowing requests from NextJS
**Solution**:
- Add CORS headers in Golang:
```go
// In Golang
w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
w.Header().Set("Access-Control-Allow-Credentials", "true")
```
- Or use `withCredentials: true` in fetch

### Issue: Token always invalid
**Cause**: Token validation logic incorrect
**Solution**:
- Use `jwt.verify()` with correct secret key
- Check token expiration time
- Verify token claims match expected format

---

## Next Steps - Enhancement Ideas

1. **Add Signup Page**: Create registration flow
2. **Add Forgot Password**: Implement password reset
3. **Add Refresh Token**: Implement token rotation
4. **Add Two-Factor Auth**: Enhance security
5. **Add OAuth**: Support Google/GitHub login
6. **Add Email Verification**: Verify email addresses
7. **Add Rate Limiting**: Prevent brute force attacks
8. **Add User Profiles**: Edit user information
9. **Add Role-Based Access**: Admin/user roles
10. **Add Audit Logging**: Track auth events

---

## Learning Resources

- [NextJS Documentation](https://nextjs.org/docs)
- [React Hook Form](https://react-hook-form.com/)
- [Zod Validation](https://zod.dev/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [OWASP Auth Cheatsheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

---

## Summary

This project teaches you:
1. ✅ How NextJS separates server and client components
2. ✅ How to create protected routes with middleware
3. ✅ How to communicate with backend APIs
4. ✅ How to validate forms with React Hook Form + Zod
5. ✅ How to manage authentication state with Context API
6. ✅ How to securely store tokens in httpOnly cookies
7. ✅ How to structure a modern NextJS application
8. ✅ How to integrate with a Golang backend

Start by reading this file, then explore each source file to see the concepts in action!
