# Deployment Checklist

## Pre-Deployment

- [x] Remove unnecessary documentation files
- [x] Remove unused SVG assets
- [x] Update README with deployment instructions
- [x] Verify build succeeds (`npm run build`)
- [x] Test all pages locally
- [ ] Add your OpenAI API key to `.env.local`
- [ ] Test AI estimate generation locally

## Vercel Deployment Steps

### 1. Push to GitHub

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings

### 3. Configure Environment Variables

In Vercel project settings:
- Go to "Settings" → "Environment Variables"
- Add: `OPENAI_API_KEY` = `your_api_key_here`
- Select: Production, Preview, Development

### 4. Deploy

- Click "Deploy"
- Wait for build to complete (1-2 minutes)
- Your app will be live at `your-project.vercel.app`

### 5. Custom Domain (Optional)

1. Go to "Settings" → "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions

## Post-Deployment Verification

Test these features on your live site:

- [ ] Landing page loads correctly
- [ ] Navigate to dashboard
- [ ] Click "Add Lead" and create a new lead
- [ ] Lead appears in pipeline
- [ ] Click on a lead to open details
- [ ] Generate AI estimate (verify OpenAI API key works)
- [ ] Edit estimate fields
- [ ] Generate proposal
- [ ] Navigate to Estimates page
- [ ] Navigate to Projects page
- [ ] Navigate to Invoices page
- [ ] Navigate to Leads page
- [ ] Test on mobile device

## Environment Variables

### Required

```bash
OPENAI_API_KEY=sk-your-openai-api-key
```

### Security Notes

- Never commit `.env.local` to Git
- Use different API keys for development and production
- Set up API key usage limits in OpenAI dashboard
- Monitor API usage to prevent unexpected costs

## Troubleshooting

### Build Fails

- Check Vercel build logs
- Verify all dependencies are in `package.json`
- Test build locally: `npm run build`

### API Routes Not Working

- Verify `OPENAI_API_KEY` is set in Vercel
- Check function logs in Vercel dashboard
- Ensure API key is valid and has credits

### Estimates Not Generating

- Check browser console for errors
- Verify OpenAI API key in Vercel settings
- Check OpenAI API status: [status.openai.com](https://status.openai.com)
- Verify billing is active on OpenAI account

## Performance Tips

- Images are automatically optimized by Next.js
- Static pages are pre-rendered for fast loading
- API routes run on Vercel Edge Functions
- Vercel automatically handles caching

## Cost Estimates

### OpenAI API

- GPT-4o-mini: ~$0.01-0.02 per estimate
- 100 estimates/month: ~$1-2
- Set usage limits in OpenAI dashboard

### Vercel Hosting

- Hobby plan: Free for personal projects
- Pro plan: $20/month for commercial use
- Includes bandwidth and function execution

## Support

- Vercel: [vercel.com/support](https://vercel.com/support)
- Next.js: [nextjs.org/docs](https://nextjs.org/docs)
- OpenAI: [platform.openai.com/docs](https://platform.openai.com/docs)

---

**Ready to deploy! 🚀**
