# Deployment Guide

This guide covers how to deploy your React Portfolio to various platforms.

## Prerequisites

- Project built successfully with `npm run build`
- Dist folder ready for deployment
- Git repository configured (optional)

---

## Option 1: Vercel (Recommended)

Vercel provides the fastest, easiest deployment experience for React applications.

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Deploy
```bash
vercel
```

This will guide you through:
- Linking your Git repository (or deploying without Git)
- Choosing a project name
- Selecting the framework (React)
- Configuring build settings

### 3. Automatic Deployments (Optional)
- Connect your GitHub repository
- Vercel will automatically deploy on every push
- Preview deployments for pull requests

### Environment Variables
If needed, add environment variables in Vercel Dashboard:
1. Go to Project Settings → Environment Variables
2. Add your variables
3. Redeploy

---

## Option 2: Netlify

### 1. Install Netlify CLI
```bash
npm install -g netlify-cli
```

### 2. Deploy
```bash
# First time deployment
netlify deploy --prod --dir=dist

# Or use interactive deploy
netlify deploy
```

### 3. Connect to Git (Optional)
```bash
netlify init
```

This allows automatic deployments on push.

### 4. Via Netlify Dashboard
1. Go to [Netlify](https://netlify.com)
2. Click "New site from Git"
3. Connect your repository
4. Set build command: `npm run build`
5. Set publish directory: `dist`

---

## Option 3: GitHub Pages

### 1. Update Vite Config
```javascript
// vite.config.ts
export default defineConfig({
  base: '/react-portfolio/', // Your repository name
  // ... rest of config
})
```

### 2. Update Package.json
```json
{
  "scripts": {
    "build": "tsc -b && vite build",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

### 3. Install gh-pages
```bash
npm install --save-dev gh-pages
```

### 4. Deploy
```bash
npm run deploy
```

### 5. Configure GitHub Settings
1. Go to Repository Settings → Pages
2. Set source to `gh-pages` branch
3. Your site will be available at `https://username.github.io/react-portfolio`

---

## Option 4: Docker (Advanced)

### 1. Create Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### 2. Build and Run Locally
```bash
docker build -t react-portfolio .
docker run -p 3000:3000 react-portfolio
```

### 3. Push to Container Registry
```bash
docker tag react-portfolio:latest username/react-portfolio:latest
docker push username/react-portfolio:latest
```

---

## Option 5: Self-Hosted (VPS)

### 1. Build the Project
```bash
npm run build
```

### 2. Upload to Server
```bash
scp -r dist/* user@your-server.com:/var/www/portfolio
```

### 3. Install Nginx
```bash
sudo apt-get update
sudo apt-get install nginx
```

### 4. Configure Nginx
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /var/www/portfolio;
        try_files $uri $uri/ /index.html;
    }
}
```

### 5. Enable HTTPS (Let's Encrypt)
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## Post-Deployment Checklist

- [ ] Site loads correctly on production URL
- [ ] All navigation links work
- [ ] Contact form functions (without backend, shows success)
- [ ] Dark/light mode toggle works
- [ ] Mobile responsive on all devices
- [ ] Images load correctly
- [ ] Performance is acceptable (check with Lighthouse)
- [ ] SEO meta tags are correct
- [ ] SSL certificate is valid (if HTTPS)
- [ ] Accessibility features work (keyboard nav, etc.)

---

## Performance Optimization

### 1. Enable Compression
Most hosting providers enable gzip by default.

### 2. Enable Caching
```javascript
// Netlify: netlify.toml
[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=3600"

[[headers]]
  for = "/index.html"
  [headers.values]
    Cache-Control = "no-cache"
```

### 3. Monitor Performance
- Use Lighthouse for performance audits
- Check Core Web Vitals in Google Search Console
- Monitor real user metrics with tools like Sentry

---

## Continuous Deployment Setup

### GitHub Actions Example
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=dist
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

---

## Troubleshooting

### 404 errors on refresh
**Solution**: Make sure your hosting is configured to serve `index.html` for all routes.

### Styles not loading
**Solution**: Check that CSS imports are correct and the build output includes CSS files.

### Images not displaying
**Solution**: Verify image paths are correct and images are included in the build output.

### Build fails
**Solution**: 
- Check Node.js version (need 16+)
- Clear node_modules and reinstall
- Check for build errors in console

---

## Support

For deployment issues:
- Check hosting provider documentation
- Review build logs for errors
- Verify all dependencies are listed in package.json
- Test locally with `npm run preview`

