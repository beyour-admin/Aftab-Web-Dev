import type { APIRoute } from 'astro';

export const prerender = false;

interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
  website?: string; // honeypot
}

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check: pretend success silently for bots
    if (body.website && body.website.trim().length > 0) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    const service = body.service?.trim() || 'General Inquiry';
    const message = body.message?.trim() ?? '';

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Name, email, and message are required.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please provide a valid email address.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Read secrets from Cloudflare runtime env or Vite import.meta.env
    const runtimeEnv = (locals as { runtime?: { env?: Record<string, string | undefined> } })?.runtime?.env;
    const apiKey = runtimeEnv?.BREVO_API_KEY ?? import.meta.env.BREVO_API_KEY;
    const fromEmail = runtimeEnv?.BREVO_FROM_EMAIL ?? import.meta.env.BREVO_FROM_EMAIL;
    const fromName = runtimeEnv?.BREVO_FROM_NAME ?? import.meta.env.BREVO_FROM_NAME ?? 'Aftab Web Dev';
    const toEmail = runtimeEnv?.BREVO_TO_EMAIL ?? import.meta.env.BREVO_TO_EMAIL;

    if (!apiKey || !fromEmail || !toEmail) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'Contact service is not configured yet. Please configure Brevo environment variables.',
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: fromName, email: fromEmail },
        to: [{ email: toEmail, name: 'Aftab Web Dev' }],
        replyTo: { email, name },
        subject: `New Portfolio Inquiry: ${service} — ${name}`,
        htmlContent: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Service:</strong> ${escapeHtml(service)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replaceAll('\n', '<br />')}</p>
        `,
        textContent: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`,
      }),
    });

    if (!brevoRes.ok) {
      const errText = await brevoRes.text();
      console.error('Brevo API error:', brevoRes.status, errText);
      return new Response(
        JSON.stringify({ ok: false, error: 'Failed to deliver message via Brevo.' }),
        { status: 502, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Contact endpoint error:', err);
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid request payload.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
