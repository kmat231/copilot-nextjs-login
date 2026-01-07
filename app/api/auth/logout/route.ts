/**
 * Logout API Route
 * POST /api/auth/logout
 * 
 * Clears session by:
 * - Calling backend logout endpoint
 * - Clearing httpOnly cookie
 */

import { NextRequest, NextResponse } from 'next/server';

export const POST = async (request: NextRequest) => {
  try {
    // Call Golang backend to invalidate session
    const backendUrl = process.env.GOLANG_BACKEND_URL || 'http://localhost:8080';
    
    // Get token from cookie to send to backend
    const token = request.cookies.get('authToken')?.value;

    if (token) {
      try {
        await fetch(`${backendUrl}/api/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });
      } catch (error) {
        console.error('Backend logout error:', error);
        // Continue with client-side logout even if backend fails
      }
    }

    const response = NextResponse.json(
      {
        success: true,
        message: 'Logged out successfully',
      },
      { status: 200 }
    );

    // Clear authentication cookie
    response.cookies.set({
      name: 'authToken',
      value: '',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred during logout',
      },
      { status: 500 }
    );
  }
};

export const GET = () => {
  return NextResponse.json(
    { message: 'Method not allowed' },
    { status: 405 }
  );
};
