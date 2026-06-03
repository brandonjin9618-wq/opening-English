import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({ message: '' }));
  const message = typeof body.message === 'string' ? body.message : '';

  return NextResponse.json({
    reply: `Mock API reply for: ${message}`,
    correction: message.toLowerCase().includes('travel') ? 'I love traveling.' : 'Your sentence is clear. Try adding one detail.',
    explanation: 'This route is reserved for connecting a real AI speaking-correction service later.',
  });
}
