/**
 * Dashboard Page
 * Protected route that shows user information
 * Demonstrates:
 * - Using auth context (useAuth hook)
 * - Protected routes with middleware
 * - Logout functionality
 * - Client components with 'use client' directive
 */

'use client';

import { useAuth } from '@/app/providers/AuthProvider';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DashboardPage() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className={`rounded-lg px-4 py-2 font-medium text-white transition-colors ${
                isLoggingOut
                  ? 'cursor-not-allowed bg-red-400'
                  : 'bg-red-600 hover:bg-red-700 active:bg-red-800'
              }`}
            >
              {isLoggingOut ? 'Logging out...' : 'Sign Out'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Card */}
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Welcome, {user?.name || 'User'}!
          </h2>
          <p className="mt-2 text-gray-600">
            You have successfully logged in to your account.
          </p>
        </div>

        {/* User Information Card */}
        <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Account Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <p className="mt-1 text-gray-900">{user?.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <p className="mt-1 text-gray-900">{user?.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                User ID
              </label>
              <p className="mt-1 font-mono text-sm text-gray-900">{user?.id}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Member Since
              </label>
              <p className="mt-1 text-gray-900">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2">Profile</h3>
            <p className="text-sm text-gray-600">
              View and edit your profile information
            </p>
            <button className="mt-4 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700">
              Go to Profile
            </button>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2">Settings</h3>
            <p className="text-sm text-gray-600">
              Manage your account settings and preferences
            </p>
            <button className="mt-4 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700">
              Go to Settings
            </button>
          </div>
        </div>

        {/* Documentation Section */}
        <div className="mt-8 rounded-lg border border-blue-100 bg-blue-50 p-6">
          <h3 className="font-semibold text-blue-900 mb-2">NextJS Fundamentals in This Project</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>✓ <strong>Server & Client Components:</strong> Layout is server, LoginForm is client</li>
            <li>✓ <strong>Middleware:</strong> Route protection and redirects</li>
            <li>✓ <strong>API Routes:</strong> Login, logout, and user endpoints</li>
            <li>✓ <strong>Context API:</strong> Auth state management with AuthProvider</li>
            <li>✓ <strong>Form Handling:</strong> React Hook Form with Zod validation</li>
            <li>✓ <strong>httpOnly Cookies:</strong> Secure token storage</li>
            <li>✓ <strong>Protected Routes:</strong> Middleware checks authentication</li>
            <li>✓ <strong>Golang Integration:</strong> Communicates with backend</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
