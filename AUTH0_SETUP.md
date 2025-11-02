# Auth0 Setup Guide

## 1. Complete Auth0 Application Setup

In your Auth0 dashboard (https://manage.auth0.com):

### Application Settings:
1. **Application Type**: Single Page Application
2. **Allowed Callback URLs**: 
   ```
   http://localhost:3000, https://melnyk.fr
   ```
3. **Allowed Logout URLs**: 
   ```
   http://localhost:3000, https://melnyk.fr
   ```
4. **Allowed Web Origins**: 
   ```
   http://localhost:3000, https://melnyk.fr
   ```

## 2. Create Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` with your Auth0 credentials:

```env
NEXT_PUBLIC_AUTH0_DOMAIN=your-tenant.auth0.com
NEXT_PUBLIC_AUTH0_CLIENT_ID=your-client-id-from-auth0
```

You can find these values in your Auth0 application settings:
- **Domain**: Found in "Basic Information" section
- **Client ID**: Found in "Basic Information" section

## 3. Test Locally

```bash
npm run dev
```

Visit `http://localhost:3000/cabinet` and test the login flow.

## 4. Deploy

⚠️ **Important**: Auth0 won't work with static export for production!

You need to either:

### Option A: Deploy to Vercel/Netlify (Recommended)
- Remove `output: 'export'` from `next.config.js`
- Deploy to Vercel or Netlify
- Add environment variables in their dashboard

### Option B: Keep Static Export (Limited)
- Auth0 authentication will work client-side
- But tokens won't be secure (stored in browser)
- No server-side API route protection

## 5. For Static Export (Current Setup)

If you want to keep FTP deployment with static export:

1. Build with environment variables:
```bash
npm run build
```

2. The Auth0 config will be bundled into the client JavaScript
3. Deploy via `./depp.sh`

**Note**: With static export, all authentication happens client-side. This is fine for protecting UI but not for sensitive data.

## Features Included

- ✅ Login/Logout buttons in navbar
- ✅ User profile display
- ✅ Protected `/cabinet` page
- ✅ Automatic redirect to login if not authenticated
- ✅ Mobile-responsive design

## Next Steps

1. Customize the cabinet page content in `pages/cabinet.tsx`
2. Add more protected pages as needed
3. Consider adding user roles/permissions via Auth0
