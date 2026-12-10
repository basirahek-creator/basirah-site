# Email from basirah.ek@gmail.com (free, about 10 minutes, once)

The admin can send a report or any message by email with one button. The email really comes **from your Gmail**, so it lands in the inbox like a normal email and replies come back to you. It is free: Google Apps Script lets a free Gmail account email about **100 people a day**.

## 1. Create the relay (in Google)
1. Sign in to Chrome **as basirah.ek@gmail.com**, open **script.google.com**, press **New project**.
2. Name it `Basirah email relay` (top left).
3. Delete the sample code, paste **all** of `email-relay/Code.gs`, press **Save** (the disk icon).
4. In the function list at the top, choose **setup**, press **Run**.
   Google asks for permission: **Review permissions → choose your account → Advanced → Go to Basirah email relay (unsafe) → Allow**. ("Unsafe" only means Google has not reviewed your own script.)
5. Open **Execution log** at the bottom. Copy the long text after `Your EMAIL_RELAY_KEY is:`. Keep it private.
6. Press **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Description: `relay`
   - Execute as: **Me (basirah.ek@gmail.com)**
   - Who has access: **Anyone** (the secret key is what protects it)
   Press **Deploy**, then copy the **Web app URL** (it ends in `/exec`).

## 2. Give the two values to Supabase
Supabase → **Edge Functions → Secrets** → add:
- `EMAIL_RELAY_URL` = the Web app URL
- `EMAIL_RELAY_KEY` = the key from step 5

No redeploy is needed. Check `https://basirah-site.pages.dev/api/health`: it now says `"email":true`.

## 3. Try it
Open a client who has an email address (or add yours with **Edit** under Client), write a message, press **Send email**. The activity list and the "Messages sent" list show **Sent**, or **Failed** with the reason.

## Update to version 2 (PDF attached to report emails)
If you set the relay up before December 2026, update it once so report emails carry the PDF itself:
1. Open your **Basirah email relay** project at script.google.com.
2. Select all the code in `Code.gs`, delete it, paste **all** of the new `email-relay/Code.gs`, press **Save**.
3. **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy.** The URL stays the same, so nothing changes in Supabase.

Until you update it, emails still go out, without the attachment; "Messages sent" then says *PDF not attached*.

## Good to know
- If you change `Code.gs` later, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**, so the same URL keeps working.
- Over the daily limit, the email is not sent and the admin says so; use WhatsApp or the **Email** button (your own mail app) that day.
- To switch it off, remove the two secrets in Supabase, or delete the deployment in Google.
