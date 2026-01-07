/**
 * Home Page
 * Landing page with introduction to the authentication flow
 */

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Auth App</h1>
            <Link
              href="/login"
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
            >
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            NextJS Authentication Demo
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            A complete learning guide for building login functionality with NextJS and Golang
          </p>

          {/* Call to Action */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/login"
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 text-center"
            >
              Get Started
            </Link>
            <Link
              href="#features"
              className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-900 hover:border-gray-400 text-center"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <section id="features" className="mt-16">
          <h3 className="mb-8 text-center text-2xl font-bold text-gray-900">
            Key Features Demonstrated
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <div className="text-3xl mb-3">🔐</div>
              <h4 className="font-semibold text-gray-900">Authentication</h4>
              <p className="mt-2 text-sm text-gray-600">
                Secure login with JWT tokens stored in httpOnly cookies
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <div className="text-3xl mb-3">⚛️</div>
              <h4 className="font-semibold text-gray-900">React Patterns</h4>
              <p className="mt-2 text-sm text-gray-600">
                Context API, hooks, and component composition patterns
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <div className="text-3xl mb-3">📝</div>
              <h4 className="font-semibold text-gray-900">Form Validation</h4>
              <p className="mt-2 text-sm text-gray-600">
                React Hook Form with Zod for type-safe validation
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <div className="text-3xl mb-3">🛣️</div>
              <h4 className="font-semibold text-gray-900">Protected Routes</h4>
              <p className="mt-2 text-sm text-gray-600">
                NextJS middleware for route protection and redirects
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <div className="text-3xl mb-3">🔗</div>
              <h4 className="font-semibold text-gray-900">API Routes</h4>
              <p className="mt-2 text-sm text-gray-600">
                Server-side endpoints for login, logout, and user info
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <div className="text-3xl mb-3">🐹</div>
              <h4 className="font-semibold text-gray-900">Golang Backend</h4>
              <p className="mt-2 text-sm text-gray-600">
                Integration with external backend for user validation
              </p>
            </div>
          </div>
        </section>

        {/* Code Example Section */}
        <section className="mt-16 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-gray-900">How It Works</h3>

          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-900">1. User submits login form</h4>
              <p className="mt-2 text-sm text-gray-600">
                Client-side form validation with React Hook Form and Zod
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900">2. Data sent to API route</h4>
              <p className="mt-2 text-sm text-gray-600">
                POST request to /api/auth/login with email and password
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900">3. Backend validation</h4>
              <p className="mt-2 text-sm text-gray-600">
                NextJS API route communicates with Golang backend
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900">4. Session created</h4>
              <p className="mt-2 text-sm text-gray-600">
                JWT token stored in httpOnly cookie for security
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900">5. User redirected</h4>
              <p className="mt-2 text-sm text-gray-600">
                Authenticated users can now access protected routes
              </p>
            </div>
          </div>
        </section>

        {/* Getting Started */}
        <section className="mt-16 rounded-lg border border-blue-100 bg-blue-50 p-8">
          <h3 className="mb-4 text-xl font-bold text-blue-900">Getting Started</h3>

          <div className="space-y-4 text-sm text-blue-800">
            <div>
              <p className="font-semibold">1. Set up environment variables:</p>
              <code className="mt-2 block bg-blue-100 p-2 rounded font-mono">
                NEXT_PUBLIC_API_URL=http://localhost:8080<br />
                GOLANG_BACKEND_URL=http://localhost:8080
              </code>
            </div>

            <div>
              <p className="font-semibold">2. Start the development server:</p>
              <code className="mt-2 block bg-blue-100 p-2 rounded font-mono">
                npm run dev
              </code>
            </div>

            <div>
              <p className="font-semibold">3. Navigate to:</p>
              <code className="mt-2 block bg-blue-100 p-2 rounded font-mono">
                http://localhost:3000/login
              </code>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
