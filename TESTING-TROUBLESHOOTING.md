# Testing & Troubleshooting Guide

## Post-Deployment Testing Checklist

### Basic Functionality Tests
- [ ] Site loads at your domain
- [ ] Page title shows correctly
- [ ] All 3 restaurant cards display
- [ ] Restaurant images load properly
- [ ] Cards are responsive on mobile
- [ ] Click on each restaurant card opens modal
- [ ] Modal can be closed (X button and outside click)
- [ ] Review form appears in modal
- [ ] Star rating system works
- [ ] Progress bar appears during submission

### Browser Compatibility
Test in multiple browsers:
- [ ] Chrome (latest)
- [ ] Safari (latest)
- [ ] Firefox (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Performance Tests
- [ ] Page loads within 3 seconds
- [ ] Images load without delays
- [ ] No JavaScript errors in console (F12)
- [ ] Responsive design works on tablet/mobile

## Common Issues & Solutions

### 1. Site Shows Blank Page
**Symptoms**: White screen, no content loads
**Solutions**:
- Check browser console (F12) for JavaScript errors
- Verify all files uploaded correctly to public_html
- Check if `index.html` is in the root directory
- Ensure file permissions are correct (644 for files, 755 for folders)

### 2. Images Not Loading
**Symptoms**: Broken image icons, alt text showing
**Solutions**:
- Verify `images/` folder uploaded to server
- Check image file names match exactly (case-sensitive)
- Ensure file permissions allow reading (644)
- Check browser network tab for 404 errors

### 3. Supabase Connection Issues
**Symptoms**: Reviews not saving, console errors about CORS
**Solutions**:
- Update `.env.production` with correct Supabase URL and key
- Rebuild: `npm run build` and re-upload
- In Supabase dashboard: Settings → API → CORS, add your domain
- Check Supabase project status (not paused)

### 4. CSS Styles Not Applied
**Symptoms**: Unstyled content, layout broken
**Solutions**:
- Verify `static/css/` folder uploaded
- Check browser console for CSS loading errors
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Ensure Tailwind CSS compiled correctly in build

### 5. Modal Not Working
**Symptoms**: Clicking cards doesn't open modal
**Solutions**:
- Check browser console for JavaScript errors
- Verify `static/js/` files uploaded correctly
- Test on different browsers
- Check if ad blockers are interfering

### 6. SSL/HTTPS Issues
**Symptoms**: "Not secure" warning, mixed content errors
**Solutions**:
- Enable SSL in GoDaddy cPanel
- Force HTTPS redirects
- Update any HTTP links to HTTPS
- Check Supabase project uses HTTPS connections

### 7. Mobile Display Issues
**Symptoms**: Layout broken on mobile, content cut off
**Solutions**:
- Test responsive breakpoints
- Check viewport meta tag in index.html
- Verify Tailwind responsive classes working
- Test on actual devices, not just browser resize

## Debugging Tools

### Browser Console (F12)
1. Open developer tools (F12)
2. Go to "Console" tab
3. Look for red error messages
4. Check "Network" tab for failed requests

### Common Error Messages:
- `404 Not Found`: File missing on server
- `CORS error`: Supabase domain not configured
- `Failed to fetch`: Network/API connection issue
- `Unexpected token`: JavaScript syntax error

### Testing Supabase Connection
Open browser console and run:
```javascript
fetch('https://your-project.supabase.co/rest/v1/', {
  headers: {
    'apikey': 'your-anon-key',
    'Authorization': 'Bearer your-anon-key'
  }
}).then(r => console.log('Supabase OK:', r.ok))
```

## Performance Optimization

### If Site is Slow:
1. Enable gzip compression in cPanel
2. Optimize images (reduce file size)
3. Enable browser caching
4. Consider using CDN
5. Minimize unused CSS/JS (already optimized in build)

### Monitoring Tools:
- Google PageSpeed Insights
- GTmetrix
- Browser DevTools Performance tab
- Lighthouse audit (in Chrome DevTools)

## Getting Help

### Error Logs:
- Check GoDaddy cPanel error logs
- Use browser console for client-side errors
- Monitor Supabase project logs

### Support Resources:
- GoDaddy hosting support
- Supabase documentation
- React deployment guides
- Browser compatibility tables

## Quick Fixes Checklist

If something's not working:
1. ✅ Clear browser cache
2. ✅ Check browser console for errors
3. ✅ Verify file uploads completed
4. ✅ Test in incognito/private mode
5. ✅ Try different browser
6. ✅ Check mobile vs desktop
7. ✅ Verify environment variables
8. ✅ Test Supabase connection
9. ✅ Check SSL certificate
10. ✅ Wait for DNS propagation (if recent changes)

Most issues can be resolved by checking these common causes!