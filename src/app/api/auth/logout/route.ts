import { NextResponse } from 'next/server';

export async function GET() {
  // Create a response
  const response = NextResponse.json({ 
    success: true
  });

  // Clear the token cookie
  response.cookies.set('token', '', { 
    httpOnly: true,
    expires: new Date(0), 
    path: '/',
  });

  return response;
}
