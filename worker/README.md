# MoMa forms Worker

A tiny Cloudflare Worker that receives website form submissions, saves each one to
KV, and emails a copy to the team. Until it's deployed, the site works fine on its
own — every form falls back to opening the visitor's email app with the message
pre-filled. Deploying this just makes submissions arrive automatically.

## What you need

- A Cloudflare account with your domain (`microalgaemuseum.com`) added.
- **Email Routing** enabled on the domain, with `hello@microalgaemuseum.com` added and
  verified as a **destination address** (Dashboard → Email → Email Routing).
- Node.js installed locally.

## Deploy (about 10 minutes)

1. **Install Wrangler and log in**
   ```sh
   cd worker
   npx wrangler login
   ```

2. **Create the KV namespace** (stores every submission):
   ```sh
   npx wrangler kv namespace create SUBMISSIONS
   ```
   Copy the `id` it prints into `wrangler.toml`, replacing `REPLACE_WITH_KV_NAMESPACE_ID`.

3. **Check the addresses in `wrangler.toml`:**
   - `TO_ADDRESS` and the `send_email` `destination_address` must be the verified
     address from Email Routing (`hello@microalgaemuseum.com`).
   - `FROM_ADDRESS` can be any address on your domain (e.g. `noreply@…`).

4. **Publish:**
   ```sh
   npx wrangler deploy
   ```
   Wrangler prints the Worker URL, e.g. `https://moma-forms.<your-subdomain>.workers.dev`.

5. **Point the site at it:** open `src/data/site.ts` and set
   ```ts
   export const FORMS_ENDPOINT = "https://moma-forms.<your-subdomain>.workers.dev";
   ```
   Commit and push. Every form on the site now POSTs here; no other change needed.

## Test it

```sh
curl -X POST https://moma-forms.<your-subdomain>.workers.dev \
  -H 'content-type: application/json' \
  -d '{"subject":"Test","Your name":"Ada","Email":"ada@example.com"}'
```
You should get `{"ok":true}` and an email at `hello@`. The submission is also in KV:
```sh
npx wrangler kv key list --binding SUBMISSIONS
```

## Reading signups later (grant evidence)

Every submission is in the `SUBMISSIONS` KV namespace. To count mailing-list signups:
```sh
npx wrangler kv key list --binding SUBMISSIONS | grep -c .
```
or filter the JSON values by `subject == "MoMa mailing list"`.

## Notes

- Sending uses Cloudflare Email Routing's `send_email` binding, which only sends to
  **verified** destination addresses — that's why `TO_ADDRESS` must be verified. It does
  not require a third-party email service. (MailChannels' free Workers integration ended
  in 2024, so we don't use it.)
- If you'd rather send to an external address or use rich templates, swap `buildEmail()`
  for a transactional provider (e.g. Resend) and add its API key as a secret with
  `npx wrangler secret put RESEND_API_KEY`.
