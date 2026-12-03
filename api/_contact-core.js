// Shared contact-form logic, used by the Vercel function (api/contact.js) and the local Express server.
// Files starting with "_" are not exposed as routes by Vercel.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 200, message: 2000 };

// Gmail HTTP API over HTTPS (port 443). SMTP is blocked on many free hosts (e.g. Render), so don't use nodemailer.
const TIMEOUT_MS = 15000;
const encodeHeader = (v) => `=?UTF-8?B?${Buffer.from(v, 'utf8').toString('base64')}?=`;

async function getAccessToken({ ClientID, client_secret, refresh_token }) {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: ClientID, client_secret, refresh_token, grant_type: 'refresh_token' }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.access_token) {
    throw new Error(`token request failed: ${res.status} ${json.error || ''} ${json.error_description || ''}`);
  }
  return json.access_token;
}

async function sendMail(env, { to, replyTo, subject, text, html }) {
  const boundary = `b_${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
  const part = (type, body) =>
    `--${boundary}\r\nContent-Type: ${type}; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n${Buffer.from(body, 'utf8').toString('base64')}\r\n`;
  const headers = [
    `From: ${env.emailid}`,
    `To: ${to}`,
    replyTo && `Reply-To: ${replyTo}`,
    `Subject: ${encodeHeader(subject)}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ].filter(Boolean);
  const raw = `${headers.join('\r\n')}\r\n\r\n${part('text/plain', text)}${part('text/html', html)}--${boundary}--`;

  const accessToken = await getAccessToken(env);
  const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ raw: Buffer.from(raw).toString('base64url') }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`gmail send failed: ${res.status} ${(await res.text()).slice(0, 300)}`);
}

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Best-effort rate limit: 5 submissions / 10 min per IP. In-memory, so it resets when a serverless
// instance is recycled; it stops casual abuse, not a determined attacker.
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_HITS;
}

/** Returns { status, body }. Never throws. */
export async function handleContact(input, ip = 'unknown') {
  const data = input && typeof input === 'object' ? input : {};

  // honeypot: real users never fill this hidden field; pretend success to bots
  if (data.company) return { status: 200, body: { success: true } };

  const name = String(data.name ?? '').trim();
  const email = String(data.email ?? '').trim();
  const message = String(data.message ?? '').trim();

  if (!name || !email || !message) return { status: 400, body: { error: 'Name, email and message are required.' } };
  if (!EMAIL_RE.test(email)) return { status: 400, body: { error: 'Please enter a valid email address.' } };
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return { status: 400, body: { error: 'One of the fields is too long.' } };
  }
  if (message.length < 10) return { status: 400, body: { error: 'Please write a slightly longer message.' } };

  if (rateLimited(ip)) return { status: 429, body: { error: 'Too many messages. Please try again later.' } };

  const { emailid, ClientID, client_secret, refresh_token } = process.env;
  if (!emailid || !ClientID || !client_secret || !refresh_token) {
    console.error('Contact form: email credentials are not configured.');
    return { status: 503, body: { error: 'The contact service is not configured yet.' } };
  }

  try {
    const env = { emailid, ClientID, client_secret, refresh_token };

    await sendMail(env, {
      to: emailid,
      replyTo: email,
      subject: `Portfolio contact from ${name.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <h2>New portfolio message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
    });

    // The old auto-reply let anyone make your Gmail send mail to any address, so it is opt-in.
    if (process.env.CONTACT_AUTOREPLY === 'true') {
      await sendMail(env, {
        to: email,
        subject: 'Thank you for contacting me',
        html: `<p>Hi ${escapeHtml(name)},</p><p>I've received your message and will get back to you as soon as possible.</p><p>Best regards,<br>Emil Baiju</p>`,
      });
    }

    return { status: 200, body: { success: true } };
  } catch (error) {
    console.error('Contact form: failed to send email:', error?.message || error);
    return { status: 500, body: { error: 'Failed to send the message. Please try again.' } };
  }
}
