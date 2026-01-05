# DNS Setup Guide for Resend with tmsubs.com.ng

## Step 1: Add Domain in Resend

1. Go to https://resend.com/domains
2. Click **"Add Domain"**
3. Enter: `tmsubs.com.ng`
4. Resend will show you the exact DNS records you need to add

## Step 2: Add DNS Records in Cloudflare

### For Sending Emails (Required):

1. **SPF Record (TXT)**
   - **Type:** `TXT`
   - **Name:** `@` (or root domain)
   - **Content:** `v=spf1 include:amazonses.com ~all`
   - **TTL:** Auto (or 3600)

2. **DMARC Record (TXT)** - Optional but recommended
   - **Type:** `TXT`
   - **Name:** `_dmarc`
   - **Content:** `v=DMARC1; p=none;`
   - **TTL:** Auto (or 3600)

### For Receiving Emails (Optional):

If you want to receive emails at your domain:

3. **MX Record**
   - **Type:** `MX`
   - **Name:** `@` (or root domain)
   - **Content:** `inbound-smtp.eu-west-1.amazonaws.com` (or the value Resend provides)
   - **Priority:** `10`
   - **TTL:** Auto (or 3600)

## Step 3: Verify in Cloudflare

1. Log in to Cloudflare Dashboard
2. Select your domain: **tmsubs.com.ng**
3. Go to **DNS** → **Records**
4. Click **"Add record"**
5. Add each record as shown above
6. Make sure **"Proxy status"** is set to **DNS only** (gray cloud) for these records

## Step 4: Wait for Verification

1. Go back to Resend dashboard
2. Click on your domain `tmsubs.com.ng`
3. Resend will automatically verify the records (usually takes 5-15 minutes)
4. Once verified, you'll see green checkmarks ✅

## Step 5: Update Environment Variables

Make sure your `.env.local` file has:

```env
RESEND_API_KEY=re_your_api_key_here
CONTACT_EMAIL=malomodamilola4@gmail.com
```

## Important Notes:

- **Don't use Cloudflare Proxy (orange cloud)** for email DNS records - they must be DNS only (gray cloud)
- DNS propagation can take up to 24 hours, but usually happens within minutes
- You can use any subdomain for sending (e.g., `noreply@tmsubs.com.ng`, `contact@tmsubs.com.ng`)
- The `from` address in the code is set to `noreply@tmsubs.com.ng` - you can change this to any email at your domain

## Testing:

Once verified, test your contact form. The email should come from `noreply@tmsubs.com.ng` instead of the default Resend address.

