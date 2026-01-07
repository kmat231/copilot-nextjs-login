/**
 * Login API Route
 * POST /api/auth/login
 * 
 * Demonstrates:
 * - Receiving form data from client
 * - Validating input server-side
 * - Communicating with Golang backend
 * - Setting httpOnly cookies for session management
 * - Error handling
 */

import { NextRequest, NextResponse } from 'next/server';
import { loginSchema } from '@/lib/validation';
import { createAuthCookie } from '@/lib/session';

// Configure route to handle POST requests
export const POST = async (request: NextRequest) => {
  try {
    // Parse incoming JSON
    const body = await request.json();

    // Validate input with Zod schema
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;

    // Call Golang backend
    const backendUrl = process.env.GOLANG_BACKEND_URL || 'http://localhost:8080';
    
    const backendResponse = await fetch(`${backendUrl}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const backendData = await backendResponse.json();

    // If backend returns error
    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          success: false,
          message: backendData.message || 'Authentication failed',
        },
        { status: backendResponse.status }
      );
    }

    // Extract token from backend response
    const token = backendData.token;
    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: 'No token received from backend',
        },
        { status: 500 }
      );
    }

    // Create response with user data
    const response = NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        user: backendData.user,
      },
      { status: 200 }
    );

    // Set httpOnly cookie with token
    // This is more secure than storing in localStorage
    response.cookies.set({
      name: 'authToken',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 86400 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred during login',
      },
      { status: 500 }
    );
  }
};

// Handle unsupported methods
export const GET = () => {
  return NextResponse.json(
    { message: 'Method not allowed' },
    { status: 405 }
  );
};
