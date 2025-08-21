# GoDaddy Deployment Guide for Palate Princess Arc

## Overview
This React application has been built for production and is ready to deploy to your GoDaddy hosting.

## Pre-Deployment Checklist
- [x] Production build created (`/build` folder)
- [x] Environment variables configured (`.env.production`)
- [ ] Supabase credentials updated with actual values
- [ ] Domain DNS configured
- [ ] SSL certificate active

## Files to Upload
The entire contents of the `build/` folder should be uploaded to your GoDaddy hosting directory.

### Build Structure:
```
build/
├── index.html          (Main HTML file)
├── images/            (Restaurant images)
├── static/
│   ├── css/          (Compiled CSS)
│   └── js/           (Compiled JavaScript)
└── asset-manifest.json
```

## Deployment Steps

### Step 1: Update Environment Variables
1. Edit `.env.production` file
2. Replace placeholder values with your actual Supabase credentials:
   - `REACT_APP_SUPABASE_URL=https://your-project.supabase.co`
   - `REACT_APP_SUPABASE_ANON_KEY=your-actual-key`
3. Rebuild after updating: `npm run build`

### Step 2: Access GoDaddy Hosting
Choose one of these methods:

#### Method A: cPanel File Manager
1. Log into your GoDaddy hosting account
2. Open cPanel
3. Click "File Manager"
4. Navigate to `public_html/` (or your domain folder)
5. Delete any existing files in the directory
6. Upload all files from your local `build/` folder
7. Extract if uploaded as ZIP

#### Method B: FTP Upload
1. Use FTP client (FileZilla, WinSCP, etc.)
2. Connect using your GoDaddy FTP credentials
3. Navigate to `public_html/` directory
4. Upload all contents from `build/` folder
5. Maintain folder structure during upload

### Step 3: Domain Configuration
1. Ensure your domain points to the hosting directory
2. If using subdirectory, update package.json `homepage` field
3. Enable SSL/HTTPS in GoDaddy hosting panel

## Important Notes

### URL Configuration
- Default setup assumes hosting at root domain (example.com)
- For subdirectory hosting, update `package.json`:
  ```json
  "homepage": "https://yourdomain.com/subfolder"
  ```
  Then rebuild: `npm run build`

### Supabase Security
- Only use public/anon keys (never service role keys)
- Enable Row Level Security (RLS) in Supabase
- Configure proper CORS settings for your domain

### File Permissions
- Ensure uploaded files have correct permissions
- HTML/CSS/JS files: 644
- Directories: 755

## Troubleshooting

### Common Issues:
1. **Blank page**: Check browser console for errors
2. **Images not loading**: Verify file paths and uploads
3. **Supabase errors**: Check environment variables and CORS
4. **CSS not loading**: Verify static file uploads

### Testing:
1. Visit your domain in browser
2. Test all restaurant cards
3. Check review modal functionality
4. Verify responsive design on mobile
5. Check browser console for errors

## Post-Deployment
1. Test all functionality
2. Monitor for any console errors
3. Set up analytics if desired
4. Consider CDN for better performance

---
Your app is now ready for deployment! Follow the steps above to get "Palate Princess Arc" live on your GoDaddy domain.