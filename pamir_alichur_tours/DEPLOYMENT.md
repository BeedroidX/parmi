# Pamir Alichur Tours - Deployment Guide

This is a premium, cinematic travel website built with React 19, Tailwind CSS 4, and Vite. It is fully optimized for deployment on both Vercel and Netlify.

## Project Structure

The website features three main pages:

- **Homepage**: Full-screen cinematic hero with parallax effects, smooth animations, and prominent CTAs
- **Destinations**: Organized regional sections (Northern, Southern, and Pamir regions) with dynamic image carousels and booking CTAs
- **Gallery**: Dynamic slideshow with category filtering and full-screen viewing mode

## Design Philosophy

The website implements a **Cinematic Orientalism with Warm Desert Tones** aesthetic:

- Warm terracotta (#C17A6B) and burnt sienna (#8B5A3C) color palette
- Vintage film grain overlays for nostalgic atmosphere
- Smooth fade-in animations and parallax scrolling
- Elegant serif typography (Playfair Display) paired with readable sans-serif (Lato)
- Asymmetric layouts creating visual rhythm and depth

## Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 with custom theme configuration
- **Build Tool**: Vite 7
- **Routing**: Wouter (lightweight client-side router)
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: CSS-based with Framer Motion support

## Deployment on Vercel

### Option 1: Using Vercel Dashboard

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the configuration from `vercel.json`
6. Click "Deploy"

### Option 2: Using Vercel CLI

```bash
npm install -g vercel
cd /home/ubuntu/pamir_alichur_tours
vercel
```

### Configuration

The `vercel.json` file contains:
- Build command: `npm run build`
- Output directory: `dist/public`
- Framework preset: Vite

## Deployment on Netlify

### Option 1: Using Netlify Dashboard

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Netlify will auto-detect the configuration from `netlify.toml`
6. Click "Deploy site"

### Option 2: Using Netlify CLI

```bash
npm install -g netlify-cli
cd /home/ubuntu/pamir_alichur_tours
netlify deploy
```

### Configuration

The `netlify.toml` file contains:
- Build command: `npm run build`
- Publish directory: `dist/public`
- Redirect rules for client-side routing
- Environment variables for production

## Environment Variables

The following environment variables are automatically injected by Manus:

- `VITE_ANALYTICS_ENDPOINT`: Analytics service endpoint
- `VITE_ANALYTICS_WEBSITE_ID`: Website ID for analytics
- `VITE_APP_ID`: Application identifier
- `VITE_APP_TITLE`: Application title
- `VITE_FRONTEND_FORGE_API_URL`: API endpoint URL

These are optional for static deployment but may be useful if you extend the project with backend features.

## Local Development

### Installation

```bash
cd /home/ubuntu/pamir_alichur_tours
npm install
```

### Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

Output will be in the `dist/public` directory.

### Type Checking

```bash
npm run check
```

## Performance Optimization

The website includes several performance optimizations:

- **Image Optimization**: Uses compressed WebP format for hero images
- **Code Splitting**: Vite automatically chunks code for optimal loading
- **CSS Optimization**: Tailwind CSS purges unused styles
- **Lazy Loading**: Images load on demand
- **Film Grain Effect**: Uses lightweight SVG-based grain overlay

## Browser Support

The website supports:

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Contact Information

- **WhatsApp**: https://wa.link/ilvyha
- **Instagram**: https://www.instagram.com/pamir_alichur_tours/
- **Email**: pamiralichurtours@gmail.com
- **Phone**: +992 (0) 03115403

## Customization

### Updating Colors

Edit the color palette in `client/src/index.css`:

```css
:root {
  --primary: #C17A6B;
  --secondary: #D4A574;
  /* ... other colors ... */
}
```

### Updating Typography

Google Fonts are loaded in `client/index.html`. To change fonts:

1. Update the font import URL
2. Update the font family declarations in `client/src/index.css`

### Adding New Pages

1. Create a new file in `client/src/pages/`
2. Add a route in `client/src/App.tsx`
3. Update navigation in `client/src/components/Navigation.tsx`

### Updating Destination Data

Edit the `destinations` object in `client/src/pages/Destinations.tsx` to add or modify destination information.

### Updating Gallery Images

Edit the `galleryImages` array in `client/src/pages/Gallery.tsx` to add new images with their categories.

## Troubleshooting

### Build Fails on Vercel/Netlify

- Ensure `npm run build` works locally
- Check that all dependencies are listed in `package.json`
- Verify Node.js version compatibility (18+)

### Images Not Loading

- Verify image URLs are correct and accessible
- Check that CDN URLs are properly formatted
- Ensure CORS headers are set correctly

### Styling Issues

- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild the project: `npm run build`
- Check that Tailwind CSS is properly configured

## Support

For issues or questions about deployment, refer to:

- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)

---

**Last Updated**: March 2026

**Version**: 1.0.0
