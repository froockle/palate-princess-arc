# Palate Princess Arc

A React application showcasing restaurant reviews with Supabase backend integration.

## Features

- Interactive restaurant cards
- Review system with star ratings
- Modal interface for detailed reviews
- Responsive design with Tailwind CSS
- Supabase database integration

## Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your Supabase credentials.

3. Start development server:
   ```bash
   npm start
   ```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables in Vercel dashboard:
   - `REACT_APP_SUPABASE_URL`
   - `REACT_APP_SUPABASE_ANON_KEY`
4. Deploy automatically

### Manual Build

```bash
npm run build
```

## Tech Stack

- React 18
- Tailwind CSS
- Supabase
- Create React App