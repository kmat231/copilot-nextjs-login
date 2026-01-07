# NextJS Authentication with Golang Backend

A production-ready authentication system demonstrating modern NextJS development patterns integrated with a Golang backend. This project is designed as a **comprehensive learning guide** for building secure login functionality in web applications.

## 🎯 What You'll Learn

This project teaches you:

1. **NextJS Fundamentals**
   - Server vs Client Components
   - App Router and file-based routing
   - API Routes for server-side endpoints
   - Middleware for route protection

2. **React Patterns**
   - Context API for global state
   - Custom hooks (useAuth)
   - Component composition
   - Client-side rendering optimization

3. **Form Handling & Validation**
   - React Hook Form for efficient forms
   - Zod for type-safe schema validation
   - Client and server-side validation
   - Error handling and display

4. **Authentication & Security**
   - JWT token management
   - httpOnly cookies for secure storage
   - Route protection with middleware
   - CSRF and XSS prevention

5. **Backend Integration**
   - API gateway pattern
   - Communication with external services
   - Error handling and retry logic
   - Request/response transformation

---

## 🏗️ Project Architecture

```
┌──────────────────────────────────────┐
│      Browser (React)                 │
│  ┌─────────────────────────────────┐ │
│  │ Pages, Components, Context      │ │
│  └──────────────┬──────────────────┘ │
└─────────────────┼────────────────────┘
                  │
                  │ HTTP/HTTPS
                  │
┌─────────────────▼────────────────────┐
│   NextJS Frontend                    │
│  ┌──────────────────────────────────┐│
│  │ layout.tsx, page.tsx             ││
│  ├──────────────────────────────────┤│
│  │ app/api/auth/* (API Routes)      ││
│  ├──────────────────────────────────┤│
│  │ middleware.ts (Route Protection) ││
│  └──────────────────────────────────┘│
└──────────────────┬───────────────────┘
                   │
                   │ HTTP
                   │
┌──────────────────▼───────────────────┐
│   Golang Backend                     │
│  ├──────────────────────────────────┐│
│  │ /api/auth/login                  ││
│  │ /api/auth/logout                 ││
│  │ /api/auth/user                   ││
│  └──────────────────────────────────┘│
└──────────────────────────────────────┘
```

---

## 📁 Project Structure

```
go-next-auth-test/
├── app/
│   ├── page.tsx                     # Home page with overview
│   ├── layout.tsx                   # Root layout with AuthProvider
│   ├── login/
│   │   └── page.tsx                 # Login page
│   ├── dashboard/
│   │   └── page.tsx                 # Protected dashboard
│   ├── api/
│   │   └── auth/
│   │       ├── login/route.ts        # Login endpoint
│   │       ├── logout/route.ts       # Logout endpoint
│   │       └── user/route.ts         # Get user endpoint
│   ├── components/
│   │   └── LoginForm.tsx             # Reusable form component
│   └── providers/
│       └── AuthProvider.tsx          # Global auth context
│
├── lib/
│   ├── types.ts                      # TypeScript interfaces
│   ├── validation.ts                 # Zod schemas
│   ├── session.ts                    # Session management
│   └── api-client.ts                 # API utilities
│
├── middleware.ts                     # Route protection middleware
├── next.config.ts                    # NextJS configuration
├── tailwind.config.ts                # Tailwind CSS config
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Dependencies
│
├── LEARNING_GUIDE.md                 # Comprehensive learning guide ⭐
├── QUICKSTART.md                     # Quick start guide
├── README.md                         # This file
└── .env.local.example                # Environment variables template
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Golang backend running (see integration section)

### Installation

1. **Clone and navigate to project**
   ```bash
   cd go-next-auth-test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8080
   GOLANG_BACKEND_URL=http://localhost:8080
   NODE_ENV=development
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## 📖 Documentation

This project includes three levels of documentation:

### 1. **QUICKSTART.md** - Get Running Fast
Quick setup, testing the flow, and troubleshooting.
- Environment setup
- Testing authentication flow
- Common issues
- Development commands

### 2. **LEARNING_GUIDE.md** - Comprehensive Concepts ⭐
In-depth explanation of every concept used.
- Architecture overview
- NextJS fundamentals
- React patterns explained
- Authentication flow details
- Security best practices
- Integration with Golang
- Enhancement ideas

### 3. **Code Comments**
Every file includes detailed comments explaining:
- Purpose of the file
- How each function works
- Key concepts being demonstrated
- Why specific patterns were chosen

---

## 🔐 Authentication Flow

```
1. User enters email/password
   ↓
2. Form validates client-side (React Hook Form + Zod)
   ↓
3. POST /api/auth/login (NextJS API route)
   ↓
4. API route validates server-side
   ↓
5. Calls Golang backend: POST /api/auth/login
   ↓
6. Backend validates credentials and returns JWT
   ↓
7. NextJS sets httpOnly cookie with JWT
   ↓
8. Response sent to client with user data
   ↓
9. Client redirects to /dashboard
   ↓
10. Middleware validates token on protected routes
    ↓
    Token valid → Load page
    Token invalid → Redirect to /login
```

---

## 🔌 Golang Backend Integration

### Required Endpoints

Your Golang backend must implement:

#### **POST /api/auth/login**
```
Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (Success - 200):
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-123",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}

Response (Error - 401):
{
  "message": "Invalid credentials"
}
```

#### **POST /api/auth/logout**
```
Request:
Authorization: Bearer <jwt_token>

Response (200):
{
  "message": "Logged out successfully"
}
```

#### **GET /api/auth/user**
```
Request:
Authorization: Bearer <jwt_token>

Response (Success - 200):
{
  "id": "uuid-123",
  "email": "user@example.com",
  "name": "John Doe",
  "createdAt": "2024-01-01T00:00:00Z"
}

Response (Error - 401):
{
  "message": "Unauthorized"
}
```

---

## 🎓 Key Concepts Demonstrated

### 1. Server vs Client Components
- **Server Components** handle data fetching and rendering on the server
- **Client Components** (marked with 'use client') handle interactivity

### 2. Middleware for Route Protection
- Runs before every request
- Can redirect unauthenticated users
- Validates JWT tokens

### 3. API Routes as Backend Gateway
- Server-side endpoints under `/app/api/`
- Can call external services (Golang backend)
- Validate input and set cookies

### 4. Context API for Global State
- Provides authentication state to entire app
- Custom useAuth() hook for easy access
- Avoids prop drilling

### 5. React Hook Form + Zod Validation
- Efficient form handling without re-rendering
- Type-safe validation schemas
- Works on client and server

### 6. httpOnly Cookies for Security
- Tokens stored in cookies, not localStorage
- Immune to XSS attacks
- Automatically sent with requests

---

## 🛠️ Development

### Available Commands
```bash
npm run dev      # Start dev server with hot reload
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

### Testing the Auth System
1. Visit `http://localhost:3000/login`
2. Enter test credentials
3. Watch DevTools → Network tab for requests
4. Check DevTools → Application → Cookies for authToken
5. After login, visit `/dashboard` to see user info

---

## 🔒 Security Features

- ✅ **httpOnly Cookies** - Tokens not accessible via JavaScript
- ✅ **Server-Side Validation** - Input validated on server
- ✅ **JWT Expiration** - Tokens expire after set time
- ✅ **CSRF Protection** - sameSite cookie flag
- ✅ **Secure Flag** - Cookies only sent over HTTPS (production)
- ✅ **Type Safety** - TypeScript catches errors at compile time
- ✅ **Input Sanitization** - Zod validates all inputs
- ✅ **Route Protection** - Middleware blocks unauthorized access

---

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| next | 16.1.1 | React framework |
| react | 19.2.3 | UI library |
| react-hook-form | ^7.51.0 | Form state management |
| zod | ^3.22.4 | Schema validation |
| @hookform/resolvers | ^3.3.4 | Hook form + Zod integration |
| axios | ^1.6.5 | HTTP client (optional) |
| tailwindcss | 4 | CSS utility framework |
| typescript | ^5 | Type safety |

---

## 📚 Next Steps

### Immediate
- [ ] Test login with Golang backend
- [ ] Verify token expiration
- [ ] Test logout flow

### Short Term (1-2 weeks)
- [ ] Add signup page
- [ ] Add forgot password flow
- [ ] Add email verification
- [ ] Add user profile page

### Medium Term (1-2 months)
- [ ] Add refresh token rotation
- [ ] Add two-factor authentication
- [ ] Add OAuth (Google, GitHub)
- [ ] Add password strength meter
- [ ] Add session management

---

## ❓ FAQ

**Q: Why use httpOnly cookies instead of localStorage?**
A: httpOnly cookies cannot be accessed by JavaScript, protecting against XSS attacks.

**Q: How do I refresh the JWT token?**
A: Implement a refresh token endpoint in your Golang backend and call it when main token expires.

**Q: Can I use NextAuth.js instead?**
A: Yes! NextAuth.js provides more features but has a steeper learning curve. This project teaches fundamentals.

**Q: Is this production-ready?**
A: It's a solid foundation. Add rate limiting, monitoring, and testing before production.

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🙏 Contributing

Found an issue or want to improve? Feel free to:
1. Open an issue on GitHub
2. Create a pull request
3. Suggest improvements

---

## Summary

This project provides a **complete, production-ready authentication system** that teaches you modern web development with:
- ⚛️ NextJS 16 with App Router
- 🔐 Secure JWT authentication
- 📝 Form validation with React Hook Form + Zod
- 🛣️ Route protection with middleware
- 🌍 Backend integration with Golang
- 🎨 Beautiful UI with Tailwind CSS
- 📚 Comprehensive learning materials

**Start with QUICKSTART.md, then dive into LEARNING_GUIDE.md for deep understanding!**

