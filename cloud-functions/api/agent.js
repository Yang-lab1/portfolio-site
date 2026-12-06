const backend = 'https://portfolio-linyang.vercel.app/api/agent';

export async function onRequest({ request }) {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...headers, Allow: 'POST' },
    });
  }

  try {
    const upstream = await fetch(backend, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: await request.text(),
      redirect: 'error',
    });
    return new Response(upstream.body, { status: upstream.status, headers });
  } catch {
    return new Response(JSON.stringify({ mode: 'fallback', error: 'backend_unavailable' }), {
      status: 502,
      headers,
    });
  }
}
