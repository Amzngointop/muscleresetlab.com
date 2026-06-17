# MuscleResetLab

Fitness recovery & massage tool affiliate review site. Built with Next.js 15, React 19, TypeScript, Tailwind CSS.

## Quick Start

```bash
npm install
npm run build
npm run start
```

Development:
```bash
npm run dev
```

## Where to Edit Content

### Products (`data/products.ts`)
All 60 products (10 categories × 6 products each). To update a product:
- Change `affiliateUrl` to update the Amazon link
- Change `imageUrl` to update the product image (must be `m.media-amazon.com` domain)
- Edit `pros`, `cons`, `summary`, `bestFor` for editorial content

### Categories (`data/categories.ts`)
Category metadata including intro paragraphs, buying guides, and FAQ items. Each category maps to `/best/[slug]`.

### Guides (`data/guides.ts`)
8 buying guides at `/guides/[slug]`. Edit `body` field for content, `coverImage` for the hero image.

## Updating Affiliate Links

The affiliate tag is embedded in `affiliateUrl` on each product in `data/products.ts`. To update the tag:
1. Search for `YOURTAG-20` across `data/products.ts`
2. Replace with your actual Amazon Associates tag

## Deployment with PM2 + Nginx

### 1. Build
```bash
npm run build
```

### 2. Start with PM2
```bash
pm2 start npm --name "musclereset" -- start
pm2 save
pm2 startup
```

### 3. Nginx config
```nginx
server {
    listen 80;
    server_name musclereset.com www.musclereset.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

After adding Nginx config:
```bash
nginx -t
systemctl reload nginx
```

### 4. SSL with Certbot
```bash
certbot --nginx -d musclereset.com -d www.musclereset.com
```

## Adding a New Product Category

1. Add 6 products to `data/products.ts` with a new `category` slug
2. Add a `Category` object to `data/categories.ts`
3. The page at `/best/[new-slug]` generates automatically

## Adding a New Guide

1. Add a `Guide` object to `data/guides.ts`
2. The page at `/guides/[new-slug]` generates automatically
3. Add a `coverImage` URL from Unsplash
