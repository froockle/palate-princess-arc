# Domain & SSL Configuration for GoDaddy

## Domain Configuration

### If using main domain (example.com)
1. Files should be uploaded to `public_html/` root
2. No additional configuration needed
3. Site will be accessible at `https://yourdomain.com`

### If using subdomain (app.example.com)
1. In GoDaddy DNS management:
   - Add CNAME record: `app` → `@` (or your hosting server)
2. Upload files to subdomain folder or create in cPanel
3. May need to wait for DNS propagation (up to 24 hours)

### If using subdirectory (example.com/app)
1. Create folder in `public_html/app/`
2. Upload build files to that subfolder
3. Update your `package.json` before rebuilding:
   ```json
   {
     "homepage": "https://yourdomain.com/app"
   }
   ```
4. Run `npm run build` again to update paths
5. Upload new build files

## SSL Certificate Setup

### GoDaddy Shared Hosting (Most Common)
1. Log into GoDaddy hosting account
2. Go to cPanel or hosting dashboard
3. Find "SSL/TLS" or "Security" section
4. Enable "Force HTTPS" or "SSL Certificate"
5. GoDaddy usually provides free SSL automatically

### Manual SSL Setup
1. In GoDaddy cPanel, find "SSL/TLS"
2. Click "Manage SSL Sites"
3. Select your domain
4. Choose "Browse Certificates" if needed
5. Click "Install Certificate"

### Verify SSL is Working
1. Visit `https://yourdomain.com` (note the 's')
2. Check for lock icon in browser address bar
3. Should redirect from `http://` to `https://`

## DNS Configuration

### Check Current DNS
1. Log into GoDaddy account
2. Go to "My Products"
3. Find your domain, click "DNS"
4. Verify A record points to hosting server IP

### Common DNS Records
- **A Record**: `@` → Your hosting server IP
- **CNAME**: `www` → `@` (for www redirect)
- **CNAME**: `app` → `@` (if using subdomain)

## Troubleshooting Domain Issues

### Site not loading
1. Check DNS propagation: use `nslookup yourdomain.com`
2. Wait up to 24 hours for DNS changes
3. Clear browser cache
4. Try incognito/private browsing

### SSL errors
1. Force HTTPS in GoDaddy cPanel
2. Update Supabase project settings to allow your domain
3. Check mixed content (HTTP resources on HTTPS page)

### Supabase CORS Issues
1. Go to Supabase project dashboard
2. Settings → API → CORS
3. Add your domain: `https://yourdomain.com`
4. Include both with and without `www`

## Testing Checklist
- [ ] Domain resolves to hosting server
- [ ] SSL certificate active (green lock)
- [ ] Site loads without errors
- [ ] All images display correctly
- [ ] Supabase connection working
- [ ] Mobile responsive design working
- [ ] No console errors in browser

## Performance Tips
1. Consider enabling gzip compression in cPanel
2. Set up browser caching rules
3. Optimize images if site loads slowly
4. Consider CDN for better global performance

Your domain should now be fully configured and secured with SSL!