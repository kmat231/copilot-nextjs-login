# Visual Code Guide - Understanding the Authentication Flow

This guide provides visual representations of how the code works together.

---

## 1. Authentication Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER VISITS /login                           │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│            app/login/page.tsx (Server Component)                │
│  - Renders the login page HTML                                  │
│  - Includes <LoginForm /> component                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│     app/components/LoginForm.tsx (Client Component)             │
│  - 'use client' - Runs in browser                               │
│  - React Hook Form handles form state                           │
│  - Zod validates email and password                             │
│  - On submit: POST /api/auth/login                              │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│         app/api/auth/login/route.ts (Server)                    │
│  - Receives: { email, password }                                │
│  - Validates with Zod schema (server-side)                      │
│  - Calls: POST http://localhost:8080/api/auth/login             │
│  - Receives: { token, user }                                    │
│  - Sets httpOnly cookie: authToken=<jwt>                        │
│  - Returns: { user, success: true }                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│     Golang Backend (Your Server)                                │
│  - Verifies email exists in database                            │
│  - Compares password hash                                       │
│  - Generates JWT token                                          │
│  - Returns token and user info                                  │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  Browser Receives Response                                      │
│  - Cookie: authToken=<jwt> (httpOnly)                           │
│  - User data to display                                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  LoginForm.tsx (Client)                                         │
│  - Receives successful response                                 │
│  - Calls: router.push('/dashboard')                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│         middleware.ts (Runs Before Page Load)                   │
│  - Checks: Does authToken cookie exist?                         │
│  - Validates: Is token not expired?                             │
│  - Allows: Navigation to /dashboard                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│      app/dashboard/page.tsx (Server Component)                  │
│  - Protected route (only if authenticated)                      │
│  - Calls useAuth() hook to get user                             │
│  - Displays: User info, logout button                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Component Hierarchy

```
RootLayout
├── AuthProvider (Client Component)
│   ├── AuthContext.Provider
│   └── children
│       ├── HomePage
│       │   └── Links to login/signup
│       │
│       ├── LoginPage (Protected by middleware)
│       │   └── LoginForm (Client Component)
│       │       ├── useForm (React Hook Form)
│       │       ├── useState (loading, error)
│       │       └── Input fields
│       │
│       └── DashboardPage (Protected by middleware)
│           └── useAuth() hook
│               ├── user state
│               ├── logout function
│               └── Display user info
```

---

## 3. File Dependencies Graph

```
app/layout.tsx
├── Imports: AuthProvider
└── Wraps: All pages

app/providers/AuthProvider.tsx
├── Exports: AuthProvider, useAuth
├── Uses: useContext, useState, useEffect
└── Calls: /api/auth/user, /api/auth/login

app/components/LoginForm.tsx
├── Imports: useForm, zodResolver, useRouter
├── Uses: React Hook Form, Zod
└── Calls: /api/auth/login

app/api/auth/login/route.ts
├── Imports: loginSchema from lib/validation
├── Validates: input with Zod
└── Calls: Golang backend

app/api/auth/logout/route.ts
├── Clears: authToken cookie
└── Calls: Golang backend

app/api/auth/user/route.ts
├── Imports: validateToken from lib/session
├── Validates: authToken cookie
└── Calls: Golang backend

middleware.ts
├── Imports: validateToken from lib/session
├── Checks: authToken cookie exists
├── Validates: token is not expired
└── Redirects: unauthenticated users to /login

lib/types.ts
├── Exports: User, LoginResponse, AuthContext, etc.
└── Used by: All other files

lib/validation.ts
├── Exports: loginSchema, signupSchema
└── Used by: API routes, LoginForm

lib/session.ts
├── Exports: validateToken, setUserSession, etc.
└── Used by: API routes, middleware, AuthProvider

lib/api-client.ts
├── Exports: apiClient singleton
└── Used by: AuthProvider (optional)
```

---

## 4. Data Flow: Login to Dashboard

```
Step 1: Form Submission
┌──────────────────┐
│  User fills form │
│  email, password │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────────────┐
│ React Hook Form captures values  │
│ Zod validates locally (client)   │
└────────┬───────────────────────┘
         │
         ▼

Step 2: API Request
┌─────────────────────────┐
│ POST /api/auth/login    │
│ Body:                   │
│ { email, password }     │
└────────┬────────────────┘
         │
         ▼

Step 3: API Route Processing
┌────────────────────────────────────────┐
│ app/api/auth/login/route.ts            │
│ 1. Parse request body                  │
│ 2. Validate with Zod schema            │
│ 3. Call Golang backend                 │
│ 4. Get JWT token from backend          │
│ 5. Set httpOnly cookie                 │
│ 6. Return user data                    │
└────────┬───────────────────────────────┘
         │
         ▼

Step 4: Browser Cookie Storage
┌──────────────────────────────────┐
│ Browser automatically stores:    │
│ Cookie: authToken=<jwt_token>   │
│ - httpOnly: true                 │
│ - secure: true (production)      │
│ - maxAge: 86400 seconds (7 days) │
└────────┬──────────────────────────┘
         │
         ▼

Step 5: Redirect
┌────────────────────────────┐
│ LoginForm calls:           │
│ router.push('/dashboard')  │
└────────┬───────────────────┘
         │
         ▼

Step 6: Middleware Check
┌──────────────────────────────────┐
│ middleware.ts intercepts GET /   │
│ dashboard                        │
│ 1. Check: authToken cookie?     │
│ 2. Validate: token not expired? │
│ 3. Allow: navigation to page    │
└────────┬────────────────────────┘
         │
         ▼

Step 7: Dashboard Loads
┌──────────────────────────────────┐
│ app/dashboard/page.tsx           │
│ 1. useAuth() gets user state     │
│ 2. Display user information      │
│ 3. Show logout button            │
└──────────────────────────────────┘
```

---

## 5. Cookie Flow

```
Initial Request (No Cookie)
┌─────────────────────────────────────┐
│ GET /login                          │
│ Cookies: (none)                     │
└──────────────────┬──────────────────┘
                   │
                   ▼
         ┌─────────────────┐
         │ Render login    │
         │ page            │
         └─────────────────┘

Form Submission (No Cookie)
┌─────────────────────────────────────┐
│ POST /api/auth/login                │
│ Body: { email, password }           │
│ Cookies: (none)                     │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│ Backend validates credentials       │
│ Returns: { token: "xyz...", user }  │
└──────────────────┬──────────────────┘
                   │
                   ▼

Response Sets Cookie
┌─────────────────────────────────────┐
│ Response Headers:                   │
│ Set-Cookie: authToken=xyz...; ...   │
│ Content: { user data }              │
└──────────────────┬──────────────────┘
                   │
                   ▼

Browser Stores Cookie
┌─────────────────────────────────────┐
│ Browser saves cookie in storage     │
│ httpOnly = not accessible via JS    │
└─────────────────────────────────────┘

Subsequent Requests (With Cookie)
┌─────────────────────────────────────┐
│ GET /dashboard                      │
│ Cookies: authToken=xyz...; (auto)   │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│ middleware.ts validates cookie      │
│ ✓ Cookie exists                     │
│ ✓ Token not expired                 │
│ ✓ Allow navigation                  │
└──────────────────┬──────────────────┘
                   │
                   ▼
         ┌─────────────────┐
         │ Load dashboard  │
         │ with user info  │
         └─────────────────┘

Logout Request (With Cookie)
┌─────────────────────────────────────┐
│ POST /api/auth/logout               │
│ Cookies: authToken=xyz...; (auto)   │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│ Clear cookie in response:           │
│ Set-Cookie: authToken=; Max-Age=0   │
│ (Browser deletes cookie)            │
└──────────────────┬──────────────────┘
                   │
                   ▼

Subsequent Requests (No Cookie)
┌─────────────────────────────────────┐
│ GET /dashboard                      │
│ Cookies: (none)                     │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│ middleware.ts checks cookie         │
│ ✗ No cookie found                   │
│ ✓ Redirect to /login                │
└─────────────────────────────────────┘
```

---

## 6. State Management with Context

```
AuthProvider Structure
┌────────────────────────────────────────┐
│ AuthProvider Component                 │
├────────────────────────────────────────┤
│ State:                                 │
│  - user: User | null                   │
│  - isLoading: boolean                  │
│  - isAuthenticated: boolean            │
├────────────────────────────────────────┤
│ Methods:                               │
│  - login(email, password)              │
│  - logout()                            │
├────────────────────────────────────────┤
│ Effects:                               │
│  - Initialize auth on component mount  │
│  - Fetch user from API                 │
│  - Update localStorage                 │
└────────┬──────────────────────────────┘
         │
         │ Provides Context
         │
         ▼
┌────────────────────────────────────────┐
│ AuthContext                            │
│ {                                      │
│   user: User | null                    │
│   isLoading: boolean                   │
│   isAuthenticated: boolean             │
│   login: Function                      │
│   logout: Function                     │
│ }                                      │
└────────┬──────────────────────────────┘
         │
         │ Consumed by
         │
         ▼
┌────────────────────────────────────────┐
│ Any Component                          │
│                                        │
│ const auth = useAuth()                 │
│ ↓                                      │
│ auth.user          (User data)         │
│ auth.isLoading     (Loading state)     │
│ auth.logout()      (Method call)       │
│ etc.                                   │
└────────────────────────────────────────┘
```

---

## 7. Validation Flow

```
Client-Side Validation (UX)
┌──────────────────────┐
│ User types email     │
└────────┬─────────────┘
         │
         ▼
┌────────────────────────────────┐
│ React Hook Form detects change │
│ (efficient - only re-render    │
│ the field, not entire form)    │
└────────┬───────────────────────┘
         │
         ▼
┌────────────────────────────────┐
│ Zod validates email             │
│ - Is it present?               │
│ - Is it a valid email format?  │
└────────┬───────────────────────┘
         │
         ▼
┌────────────────────────────────┐
│ Display error or clear error   │
│ { email: "Invalid email" }     │
│ (Real-time feedback)           │
└────────────────────────────────┘

Server-Side Validation (Security)
┌────────────────────────────────┐
│ POST /api/auth/login            │
│ Body: { email, password }       │
└────────┬───────────────────────┘
         │
         ▼
┌────────────────────────────────┐
│ Parse JSON body                │
│ Zod validates schema            │
│ - Check structure              │
│ - Check data types             │
│ - Check constraints            │
└────────┬───────────────────────┘
         │
         ├─ Validation Failed?
         │  ├─ Return 400 error
         │  └─ Tell client what's wrong
         │
         └─ Validation Passed?
            │
            ▼
          ┌────────────────────────────┐
          │ Call Golang backend        │
          │ With validated data        │
          │ (guaranteed safe)          │
          └────────────────────────────┘
```

---

## 8. Request-Response Cycle

```
┌─────────────────────────────────────────────────────────┐
│                  BROWSER                                │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ Step 1: User fills form and submits              │  │
│  │ LoginForm.tsx (Client Component)                 │  │
│  │                                                   │  │
│  │ const handleSubmit = async (data) => {           │  │
│  │   const res = await fetch('/api/auth/login', {  │  │
│  │     body: JSON.stringify(data)                   │  │
│  │   })                                             │  │
│  │ }                                                │  │
│  └────────────────┬────────────────────────────────┘  │
│                   │                                     │
│                   │ HTTP POST                           │
│                   │ /api/auth/login                     │
│                   ▼                                     │
└─────────────────────────────────────────────────────────┘
                    │
                    │
┌───────────────────▼─────────────────────────────────────┐
│              NEXTJS SERVER (Node.js)                    │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ Step 2: API Route processes request             │  │
│  │ app/api/auth/login/route.ts                      │  │
│  │                                                   │  │
│  │ export const POST = async (request) => {        │  │
│  │   const body = await request.json()             │  │
│  │   const validated = loginSchema.parse(body)    │  │
│  │   // validated is type-safe!                    │  │
│  │ }                                                │  │
│  └────────────────┬────────────────────────────────┘  │
│                   │                                     │
│                   │ HTTP POST                           │
│                   │ (with email/password)               │
│                   ▼                                     │
└─────────────────────────────────────────────────────────┘
                    │
                    │
┌───────────────────▼─────────────────────────────────────┐
│            GOLANG BACKEND SERVER                        │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ Step 3: Backend validates credentials           │  │
│  │ POST /api/auth/login                             │  │
│  │                                                   │  │
│  │ 1. Check email exists in DB                     │  │
│  │ 2. Compare password hash                        │  │
│  │ 3. Generate JWT token                           │  │
│  │ 4. Return { token, user }                       │  │
│  └────────────────┬────────────────────────────────┘  │
│                   │                                     │
│                   │ HTTP Response                       │
│                   │ { token: "xyz...", user: {...} }    │
│                   ▼                                     │
└─────────────────────────────────────────────────────────┘
                    │
                    │
┌───────────────────▼─────────────────────────────────────┐
│              NEXTJS SERVER (Node.js)                    │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ Step 4: API Route sets cookie and responds      │  │
│  │                                                   │  │
│  │ response.cookies.set({                          │  │
│  │   name: 'authToken',                            │  │
│  │   value: token,                                 │  │
│  │   httpOnly: true,                               │  │
│  │   ...                                            │  │
│  │ })                                               │  │
│  │                                                   │  │
│  │ return NextResponse.json({                       │  │
│  │   user: userData                                │  │
│  │ })                                               │  │
│  └────────────────┬────────────────────────────────┘  │
│                   │                                     │
│                   │ HTTP Response                       │
│                   │ Set-Cookie: authToken=xyz...        │
│                   │ { user: {...} }                     │
│                   ▼                                     │
└─────────────────────────────────────────────────────────┘
                    │
                    │
┌───────────────────▼─────────────────────────────────────┐
│                  BROWSER                                │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ Step 5: Browser stores cookie and redirects     │  │
│  │ LoginForm.tsx                                    │  │
│  │                                                   │  │
│  │ // Browser auto-stores cookie                   │  │
│  │ // (httpOnly = JS can't see it)                 │  │
│  │                                                   │  │
│  │ router.push('/dashboard') // Redirect           │  │
│  └────────────────┬────────────────────────────────┘  │
│                   │                                     │
│                   │ Navigation to /dashboard            │
│                   ▼                                     │
└─────────────────────────────────────────────────────────┘
                    │
                    │
┌───────────────────▼─────────────────────────────────────┐
│              NEXTJS MIDDLEWARE                          │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ Step 6: Middleware checks authentication        │  │
│  │ middleware.ts                                    │  │
│  │                                                   │  │
│  │ export function middleware(request) {           │  │
│  │   const token = request.cookies.get('authToken')│  │
│  │   // ✓ Token exists!                           │  │
│  │   // ✓ Not expired!                            │  │
│  │   // → Allow page load                          │  │
│  │ }                                                │  │
│  └────────────────┬────────────────────────────────┘  │
│                   │                                     │
│                   │ Allow                               │
│                   ▼                                     │
└─────────────────────────────────────────────────────────┘
                    │
                    │
┌───────────────────▼─────────────────────────────────────┐
│              PAGE LOAD & RENDER                         │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ Step 7: Dashboard page loads                    │  │
│  │ app/dashboard/page.tsx                           │  │
│  │                                                   │  │
│  │ 'use client'                                     │  │
│  │ const { user } = useAuth()                       │  │
│  │ return <div>{user.name}</div>                    │  │
│  │                                                   │  │
│  │ ✓ Displays user information                     │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│                   ✓ LOGGED IN!                          │
└─────────────────────────────────────────────────────────┘
```

---

## 9. Error Handling Flow

```
Validation Error (Client)
┌─────────────────────────────┐
│ User enters: "invalid"      │
│ (not an email)              │
└──────────┬──────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│ Zod validation runs              │
│ ✗ Not a valid email              │
│ Error: { email: "Invalid email" }│
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│ LoginForm displays error message │
│ User sees: "Please enter a       │
│ valid email address"             │
│ Form NOT submitted               │
└──────────────────────────────────┘

Validation Error (Server)
┌─────────────────────────────┐
│ Attacker sends:             │
│ { email: 123, pass: null }  │
│ (wrong types)               │
└──────────┬──────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│ API Route receives request       │
│ Zod validates structure          │
│ ✗ Wrong types                    │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│ Return 400 Bad Request           │
│ {                                │
│   success: false,                │
│   errors: { ... }                │
│ }                                │
└──────────────────────────────────┘

Authentication Error
┌─────────────────────────────┐
│ User enters:                │
│ email: "user@test.com"      │
│ password: "wrong"           │
└──────────┬──────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│ Golang backend validates         │
│ ✓ Email exists                   │
│ ✗ Password doesn't match         │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│ Backend returns 401              │
│ { message: "Invalid credentials" }
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│ API Route receives 401           │
│ Passes error to client           │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│ LoginForm displays error message │
│ User sees: "Invalid credentials" │
│ Form stays on page               │
└──────────────────────────────────┘
```

---

## 10. Protected Route Check

```
Scenario 1: User NOT Logged In
┌─────────────────────────────────────┐
│ User visits: http://localhost:3000/ │
│ dashboard                           │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ middleware.ts intercepts request     │
│                                      │
│ const token = cookies.get('authToken')
│ // null (no cookie)                 │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ Check: Is this protected route?      │
│ /dashboard → YES, protected         │
│                                      │
│ Check: User authenticated?           │
│ → NO (no token)                      │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ Redirect:                            │
│ response.redirect('/login')          │
│                                      │
│ User sees: Login page               │
└──────────────────────────────────────┘

Scenario 2: User IS Logged In
┌─────────────────────────────────────┐
│ User visits: http://localhost:3000/ │
│ dashboard                           │
│ (authToken cookie automatically     │
│ sent with request)                  │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ middleware.ts intercepts request     │
│                                      │
│ const token = cookies.get('authToken')
│ // "eyJhbGciOiJIUzI1NiI..." (exists)│
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ Validate token:                      │
│ - Is it valid JWT? → YES            │
│ - Is it expired? → NO               │
│ - Claims correct? → YES             │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ Token is valid!                      │
│ NextResponse.next()                  │
│ (allow page load)                    │
│                                      │
│ User sees: Dashboard page           │
└──────────────────────────────────────┘

Scenario 3: Token Expired
┌─────────────────────────────────────┐
│ User visits: http://localhost:3000/ │
│ dashboard                           │
│ (old authToken cookie sent)         │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ middleware.ts intercepts request     │
│                                      │
│ const token = cookies.get('authToken')
│ // "eyJhbGciOiJIUzI1NiI..." (exists)│
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ Validate token:                      │
│ - Is it valid JWT? → YES            │
│ - Is it expired? → YES ✗            │
│   Expiration: Jan 1 2026            │
│   Current: Jan 6 2026               │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ Token is invalid/expired             │
│ response.redirect('/login')          │
│                                      │
│ User sees: Login page               │
│ (needs to log in again)             │
└──────────────────────────────────────┘
```

---

## Summary

These visual guides show:

1. **Authentication Flow** - How login works end-to-end
2. **Component Hierarchy** - How components nest together
3. **File Dependencies** - How files depend on each other
4. **Data Flow** - How data moves from login to dashboard
5. **Cookie Management** - How cookies are stored and used
6. **State Management** - How Context provides auth state
7. **Validation** - How client and server validation work
8. **Request/Response** - The complete request cycle
9. **Error Handling** - How errors are managed
10. **Protected Routes** - How routes are protected

Reference these diagrams when exploring the code!
