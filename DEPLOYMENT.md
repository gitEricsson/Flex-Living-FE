# Frontend Deployment Guide

Complete guide for deploying the Flex Living Reviews Dashboard frontend.

## Quick Start

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Deployment Platforms

### 1. Vercel (Recommended)

Best for Next.js applications with automatic deployments.

**Option A: Via GitHub**

1. Push code to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Sign in with GitHub
4. Click "Import Project"
5. Select your repository
6. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
7. Add environment variables:
   ```
   NEXT_PUBLIC_API_BASE_URL=https://your-backend-url.com
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
   ```
8. Click "Deploy"

**Option B: Via CLI**

```bash
npm i -g vercel
vercel login
cd frontend
vercel
```

Follow prompts and add environment variables in Vercel dashboard.

### 2. Netlify

1. Create account at [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Configure build settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
5. Add environment variables in site settings
6. Deploy

### 3. Render

1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: flex-living-frontend
   - **Root Directory**: `frontend`
   - **Environment**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
5. Add environment variables:
   ```
   NEXT_PUBLIC_API_BASE_URL=https://your-backend.onrender.com
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
   ```
6. Create service

### 4. Docker

Create `frontend/Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t flex-living-frontend .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_BASE_URL=https://your-backend.com \
  -e NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key \
  flex-living-frontend
```

## Environment Variables

### Required Variables

```env
NEXT_PUBLIC_API_BASE_URL=https://your-backend-url.com
```

### Optional Variables

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## Build Configuration

The project uses Next.js with the following configuration in `next.config.mjs`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};
```

For production, consider:

- Removing `ignoreBuildErrors`
- Enabling image optimization
- Adding security headers

## Post-Deployment Checklist

- [ ] Frontend loads without errors
- [ ] Can navigate to dashboard
- [ ] Can navigate to property pages
- [ ] Backend API calls successful
- [ ] No CORS errors in console
- [ ] Google Maps displays (if configured)
- [ ] Images load correctly
- [ ] Responsive on mobile devices
- [ ] HTTPS enabled

## Performance Optimization

### 1. Enable Image Optimization

Remove from `next.config.mjs`:

```javascript
images: {
  unoptimized: true,
}
```

Use Next.js Image component:

```jsx
import Image from 'next/image';
<Image src="/path/to/image.jpg" width={500} height={300} />;
```

### 2. Add Analytics

Vercel Analytics (already included):

```jsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 3. Enable Caching

Add to `next.config.mjs`:

```javascript
async headers() {
  return [
    {
      source: '/api/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=3600' },
      ],
    },
  ];
}
```

## Troubleshooting

**Problem**: Build fails
**Solution**:

```bash
rm -rf .next node_modules
npm install
npm run build
```

**Problem**: API calls failing
**Solution**: Check `NEXT_PUBLIC_API_BASE_URL` matches backend URL

**Problem**: Map not displaying
**Solution**:

1. Verify Google Maps API key is correct
2. Check API key restrictions in Google Cloud Console
3. Ensure billing is enabled

**Problem**: 404 errors
**Solution**: Configure platform to handle Next.js routing (Vercel does this automatically)

## Custom Domain

### Vercel

1. Go to project settings → Domains
2. Add your domain
3. Follow DNS configuration instructions
4. SSL certificate is automatic

### Netlify

1. Go to site settings → Domain management
2. Add custom domain
3. Configure DNS records
4. SSL certificate is automatic

## Monitoring

- Use Vercel Analytics for Next.js apps
- Check browser console for errors
- Monitor API response times
- Track bundle size
- Use Lighthouse for performance audits

## Security Headers

Add to `next.config.mjs`:

```javascript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin',
        },
      ],
    },
  ];
}
```

## Related Documentation

- [Frontend README](./README.md)
- [Backend Deployment Guide](../backend/DEPLOYMENT.md)
- [Main README](../README.md)
