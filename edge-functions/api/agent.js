const backend = 'https://portfolio-linyang.vercel.app/api/agent';

export function onRequest({ request }) {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', Allow: 'POST' },
    });
  }
  // Preserve the JSON POST while avoiding an unreliable cross-provider server hop.
  return new Response(null, {
    status: 307,
    headers: { Location: backend, 'Cache-Control': 'no-store' },
  });
}
