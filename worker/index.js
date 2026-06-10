/**
 * MoMa forms Worker
 * -----------------
 * Receives form submissions from the website as JSON, stores each one in KV,
 * and emails a copy to the team via Cloudflare Email Routing's send_email binding.
 *
 * The site sends: { subject, ...fields }  (see InquiryForm.astro).
 * Point the site at this Worker by setting FORMS_ENDPOINT in src/data/site.ts to
 * the Worker's URL. Until then, the site falls back to a pre-filled mailto: link.
 *
 * Bindings expected (see wrangler.toml):
 *   - SUBMISSIONS  : KV namespace (stores every submission)
 *   - SEND_EMAIL   : send_email binding (Email Routing)
 *   - TO_ADDRESS   : var, e.g. "hello@microalgaemuseum.com" (must be a verified
 *                    destination address in Email Routing)
 *   - FROM_ADDRESS : var, an address on a domain you control in this account
 *   - ALLOW_ORIGIN : var, e.g. "https://microalgaemuseum.com"
 */

import { EmailMessage } from "cloudflare:email";

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOW_ORIGIN || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "content-type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return json({ error: "method not allowed" }, 405, cors);
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ error: "invalid JSON" }, 400, cors);
    }

    // Honeypot — the form omits this on real submissions; bots fill it.
    if (data.company) {
      return json({ ok: true }, 200, cors); // pretend success, drop silently
    }

    const subject = String(data.subject || "MoMa form submission").slice(0, 200);
    const fields = Object.fromEntries(
      Object.entries(data).filter(([k]) => k !== "subject" && k !== "company"),
    );

    const record = {
      subject,
      fields,
      receivedAt: new Date().toISOString(),
      ip: request.headers.get("cf-connecting-ip") || null,
    };

    // 1) Persist to KV (durable record, also future grant evidence: signup counts).
    if (env.SUBMISSIONS) {
      const key = `${record.receivedAt}-${crypto.randomUUID()}`;
      await env.SUBMISSIONS.put(key, JSON.stringify(record));
    }

    // 2) Email a copy to the team.
    if (env.SEND_EMAIL && env.TO_ADDRESS && env.FROM_ADDRESS) {
      try {
        await env.SEND_EMAIL.send(buildEmail(env, subject, fields));
      } catch (err) {
        // KV already has the record, so don't fail the visitor's submission.
        console.error("send_email failed:", err);
      }
    }

    return json({ ok: true }, 200, cors);
  },
};

function buildEmail(env, subject, fields) {
  const lines = Object.entries(fields).map(([k, v]) => `${k}:\n${v}\n`);
  const body = `New MoMa submission — ${subject}\n\n${lines.join("\n")}`;

  const raw =
    `From: MoMa Website <${env.FROM_ADDRESS}>\r\n` +
    `To: <${env.TO_ADDRESS}>\r\n` +
    `Subject: [MoMa] ${subject}\r\n` +
    `Content-Type: text/plain; charset=utf-8\r\n` +
    `MIME-Version: 1.0\r\n` +
    `\r\n` +
    body.replace(/\n/g, "\r\n");

  return new EmailMessage(env.FROM_ADDRESS, env.TO_ADDRESS, raw);
}

function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", ...headers },
  });
}
