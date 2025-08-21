# Quick GoDaddy Upload Steps

## Before You Start
1. ✅ Update `.env.production` with real Supabase credentials
2. ✅ Run `npm run build` to rebuild with new credentials
3. ✅ Have your GoDaddy hosting login ready

## Upload Method 1: cPanel File Manager (Recommended)
1. Log into your GoDaddy hosting account
2. Click "cPanel" or "Hosting Dashboard"
3. Find and click "File Manager"
4. Navigate to `public_html/` folder
5. **Delete all existing files** in public_html
6. Click "Upload" button
7. Select ALL files and folders from your local `build/` folder:
   - `index.html`
   - `images/` folder
   - `static/` folder  
   - `asset-manifest.json`
8. Wait for upload to complete
9. If files were zipped, extract them in cPanel

## Upload Method 2: FTP Client
1. Download FileZilla (free FTP client)
2. Get FTP credentials from GoDaddy hosting panel
3. Connect to your hosting server
4. Navigate to `public_html/` on server side
5. Delete existing files
6. Drag and drop all files from local `build/` folder
7. Maintain folder structure during transfer

## After Upload
1. Visit your domain in browser
2. Check if site loads correctly
3. Test restaurant cards and modal functionality
4. Check browser console (F12) for any errors

## Files Structure on Server
Your `public_html/` should contain:
```
public_html/
├── index.html
├── images/
│   ├── fenwick.png
│   ├── posterino-osteria.png
│   └── rafis.png
├── static/
│   ├── css/
│   └── js/
└── asset-manifest.json
```

## Next Steps
Once uploaded successfully:
- Test all functionality
- Check mobile responsiveness  
- Monitor for any issues
- Consider setting up SSL if not already active