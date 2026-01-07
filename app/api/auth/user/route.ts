/**
 * Get User API Route
 * GET /api/auth/user
 * 
 * Retrieves current user information
 * Demonstrates protected route with token validation
 */

import { NextRequest, NextResponse } from 'next/server';
import { validateToken } from '@/lib/session';

export const GET = async (request: NextRequest) => {
  try {
    // Get token from cookie
    const token = request.cookies.get('authToken')?.value;

    if (!token) {
      return NextResponse.json(
        { message: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Validate token
    const payload = validateToken(token);
    if (!payload) {
      return NextResponse.json(
        { message: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    // Call backend to get user data
    const backendUrl = process.env.GOLANG_BACKEND_URL || 'http://localhost:8080';
    
    const userResponse = await fetch(`${backendUrl}/api/auth/user`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!userResponse.ok) {
      return NextResponse.json(
        { message: 'Failed to fetch user data' },
        { status: userResponse.status }
      );
    }

    const userData = await userResponse.json();

    return NextResponse.json(userData, { status: 200 });
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { message: 'An error occurred' },
      { status: 500 }
    );
  }
};

export const POST = () => {
  return NextResponse.json(
    { message: 'Method not allowed' },
    { status: 405 }
  );
};
