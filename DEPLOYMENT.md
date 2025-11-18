# Lodash Playground - Deployment Guide

## Quick Deploy Options

### 1. Vercel (Recommended - Easiest)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rochiyat-bit/lodash-example-compile)

**Manual Deploy:**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### 2. Netlify

**Via Netlify CLI:**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

**Manual Setup:**
- Build command: `npm run build`
- Publish directory: `.next`
- Node version: 18

### 3. Docker

**Build and run:**
```bash
# Build image
docker build -t lodash-playground .

# Run container
docker run -p 3000:3000 lodash-playground

# Access at http://localhost:3000
```

**Docker Compose:**
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

### 4. Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

### 5. Render

1. Connect your GitHub repository
2. Set build command: `npm install && npm run build`
3. Set start command: `npm start`
4. Deploy

### 6. AWS Amplify

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Configure
amplify configure

# Initialize
amplify init

# Add hosting
amplify add hosting

# Publish
amplify publish
```

### 7. Google Cloud Run

```bash
# Build and deploy
gcloud run deploy lodash-playground \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### 8. Azure Static Web Apps

```bash
# Install Azure CLI
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# Login
az login

# Deploy
az staticwebapp create \
  --name lodash-playground \
  --resource-group myResourceGroup \
  --source https://github.com/yourusername/lodash-example-compile \
  --location "eastus2" \
  --branch main \
  --app-location "/" \
  --api-location "api" \
  --output-location ".next"
```

## Environment Variables

This application doesn't require any environment variables. It's a pure client-side app.

## Performance Optimization

The application is already optimized for production:
- ✅ Static page generation
- ✅ Code splitting
- ✅ Minification
- ✅ Image optimization ready
- ✅ CSS optimization

## Post-Deployment Checklist

- [ ] Verify all Lodash functions work correctly
- [ ] Test code execution in different browsers
- [ ] Check mobile responsiveness
- [ ] Verify syntax highlighting works
- [ ] Test search functionality
- [ ] Check console output display

## Monitoring

### Vercel Analytics (if using Vercel)
```bash
npm install @vercel/analytics
```

Then add to `pages/_app.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
```

## Custom Domain

### Vercel
```bash
vercel domains add yourdomain.com
```

### Netlify
```bash
netlify domains:add yourdomain.com
```

## SSL Certificate

All mentioned platforms provide free SSL certificates automatically.

## Troubleshooting

**Build fails:**
- Ensure Node.js version is 18 or higher
- Run `npm install` to update dependencies
- Clear cache: `rm -rf .next node_modules && npm install`

**Runtime errors:**
- Check browser console for errors
- Verify all dependencies are installed
- Ensure JavaScript is enabled in browser

**Styling issues:**
- Clear browser cache
- Hard refresh (Ctrl/Cmd + Shift + R)

## Support

For issues, please open a ticket on GitHub Issues.
