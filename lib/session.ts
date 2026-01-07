/**
 * Session Management
 * Handles JWT token storage, validation, and retrieval
 * Uses httpOnly cookies via API routes for security
 */

import { SessionPayload } from './types';

/**
 * Stores user data in localStorage (for client-side reference)
 * Note: Sensitive data (tokens) should be stored in httpOnly cookies
 * which are managed by the server
 */
export function setUserSession(user: any): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('user', JSON.stringify(user));
  }
}

/**
 * Retrieves user data from localStorage
 */
export function getUserSession(): any | null {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
  return null;
}

/**
 * Clears all session data
 */
export function clearSession(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }
}

/**
 * Checks if user is authenticated
 * This is a client-side check - actual validation happens server-side
 */
export function isAuthenticated(): boolean {
  if (typeof window !== 'undefined') {
    return !!localStorage.getItem('user');
  }
  return false;
}

/**
 * Server-side function to validate JWT token
 * This would be called in API routes or middleware
 */
export function validateToken(token: string): SessionPayload | null {
  try {
    // In production, verify the JWT signature with your secret key
    // This is a simplified example
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const payload = JSON.parse(
      Buffer.from(parts[1], 'base64').toString()
    );

    // Check if token is expired
    if (payload.exp && payload.exp < Date.now() / 1000) {
      return null;
    }

    return payload;
  } catch (error) {
    console.error('Token validation error:', error);
    return null;
  }
}

/**
 * Gets token from cookies (server-side)
 * Used in API routes and middleware
 */
export function getTokenFromCookies(cookieString: string): string | null {
  try {
    const cookies = cookieString.split(';').reduce((acc: any, cookie) => {
      const [key, value] = cookie.trim().split('=');
      acc[key] = value;
      return acc;
    }, {});
    return cookies.authToken || null;
  } catch (error) {
    return null;
  }
}

/**
 * Creates Set-Cookie header for httpOnly cookie
 * Should be called from API routes
 */
export function createAuthCookie(token: string, maxAge: number = 86400): string {
  return `authToken=${token}; Max-Age=${maxAge}; Path=/; HttpOnly; Secure; SameSite=Lax`;
}

/**
 * Creates cookie to clear authentication
 */
export function createClearAuthCookie(): string {
  return 'authToken=; Max-Age=0; Path=/; HttpOnly; Secure; SameSite=Lax';
}
