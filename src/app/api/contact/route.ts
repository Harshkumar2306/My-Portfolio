// Optional direct delivery. No provider credentials are ever exposed to the client.
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) return Response.json({ error: 'Direct delivery not configured' }, { status: 503 });
  // Reject cross-origin browser submissions and unexpected payloads.
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host || ![ 'https://' + host, 'http://' + host ].includes(origin)) {
    return Response.json({ error: 'Invalid origin' }, { status: 403 });
  }
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return Response.json({ error: 'Invalid content type' }, { status: 415 });
  }
  const raw = await request.text();
  if (raw.length > 12000) return Response.json({ error: 'Message too large' }, { status: 413 });
  let data: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
    data = parsed as Record<string, unknown>;
  } catch { return Response.json({ error: 'Invalid request' }, { status: 400 }); }
  if (data.website) return Response.json({ error: 'Invalid submission' }, { status: 400 });
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  if (!name || name.length > 100 || /[\r\n]/.test(name) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      !message || message.length > 3000) {
    return Response.json({ error: 'Invalid contact fields' }, { status: 400 });
  }
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: ['kumarharsh2306@gmail.com'], reply_to: email,
        subject: 'Portfolio inquiry from ' + name,
        text: message + '\n\nFrom: ' + name + ' (' + email + ')',
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return Response.json({ error: 'Delivery unavailable' }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'Delivery unavailable' }, { status: 502 });
  }
}
