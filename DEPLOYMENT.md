# Deployment Guide

This guide will help you deploy OCode to production.

## Deployment Options

OCode can be deployed to any static hosting service that supports environment variables:

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages (with additional configuration)

## Prerequisites

- A Supabase account with your project set up
- An OpenAI API key
- Your repository pushed to GitHub

## Deploy to Vercel

1. **Connect Repository**
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Environment Variables**
   - Add the following environment variables:
     ```
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

3. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your application

## Deploy to Netlify

1. **Connect Repository**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Choose your repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Configure Environment Variables**
   - Go to Site settings → Environment variables
   - Add:
     ```
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

4. **Deploy**
   - Click "Deploy site"

## Deploy to Cloudflare Pages

1. **Connect Repository**
   - Go to [Cloudflare Pages](https://pages.cloudflare.com)
   - Click "Create a project"
   - Connect your GitHub account and select the repository

2. **Configure Build Settings**
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`

3. **Configure Environment Variables**
   - Add environment variables:
     ```
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

4. **Deploy**
   - Click "Save and Deploy"

## Supabase Edge Function

Your Edge Function is already deployed to Supabase and configured with your OpenAI API key.

### Verify Edge Function

1. Go to your Supabase Dashboard
2. Navigate to Edge Functions
3. You should see `generate-solution` listed
4. The function is automatically configured with the necessary secrets

## Post-Deployment

### Test Your Deployment

1. Visit your deployed URL
2. Enter a test problem
3. Verify the solution is generated correctly

### Monitor Usage

- **Supabase**: Monitor Edge Function invocations in your Supabase dashboard
- **OpenAI**: Track API usage in your OpenAI dashboard

### Update Secrets (if needed)

If you need to update your OpenAI API key or other secrets, the Supabase platform handles this automatically.

## Troubleshooting

### Build Fails

- Check that all dependencies are in `package.json`
- Verify Node.js version (18+)
- Check build logs for specific errors

### Edge Function Errors

- Verify the Edge Function is deployed in Supabase
- Check Edge Function logs in Supabase dashboard
- Ensure secrets are properly configured

### CORS Issues

- The Edge Function includes proper CORS headers
- If issues persist, check browser console for specific errors

### API Key Issues

- Verify your OpenAI API key is valid
- Check you have credits in your OpenAI account
- The key is automatically configured in your Supabase environment

## Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS as instructed

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Follow DNS configuration steps

### Cloudflare Pages
1. Go to Custom domains
2. Add your domain
3. Update DNS records

## Performance Optimization

- All assets are automatically optimized during build
- Vite handles code splitting and tree shaking
- Images should be served via CDN (consider using Cloudflare Images)

## Security Considerations

- Never commit API keys to version control
- Use environment variables for all sensitive data
- The Supabase anon key is safe to expose in frontend code
- Edge Functions handle all API key interactions securely

## Cost Management

- **Vercel**: Free tier includes 100GB bandwidth
- **Netlify**: Free tier includes 100GB bandwidth
- **Cloudflare Pages**: Free tier includes unlimited bandwidth
- **Supabase**: Free tier includes 500k Edge Function invocations
- **OpenAI**: GPT-4o-mini costs ~$0.15 per 1M input tokens

## Support

If you encounter issues during deployment:
1. Check the deployment platform's logs
2. Verify all environment variables are set correctly
3. Check Supabase Edge Function logs
4. Review OpenAI API usage and limits
