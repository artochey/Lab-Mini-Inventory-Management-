# 🚀 GitHub & Deployment Guide

## ✅ Local Setup Complete

Your Inventory Management System is ready! The dev server is running at `http://localhost:5173/`

## 📦 What's Included

✅ Complete React + TypeScript project
✅ Custom Hook (useInventory) 
✅ React Router DOM (2 pages)
✅ Tailwind CSS styling
✅ Search functionality
✅ CRUD Operations
✅ Production build (dist/)

---

## 🐙 Step 1: Push to GitHub

### Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository called `inventory-management`
3. Choose **Public** visibility
4. Click "Create repository"

### Push Your Code

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Inventory Management System"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/inventory-management.git
git branch -M main
git push -u origin main
```

---

## 🌐 Step 2: Deploy to Vercel (Recommended)

### Option A: Using GitHub (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select "Import Git Repository"
4. Choose your `inventory-management` repository
5. Click "Deploy"
6. ✅ Done! Vercel auto-detects Vite and deploys automatically

**Your live URL:** `https://inventory-management.vercel.app` (auto-generated)

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts
```

---

## 🚀 Step 3: Deploy to Netlify

### Option A: Using GitHub

1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub account
4. Select your `inventory-management` repository
5. Configure:
   - **Build command:** `bun run build`
   - **Publish directory:** `dist`
6. Click "Deploy site"

### Option B: Drag & Drop

1. Run: `bun run build`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist/` folder there
4. ✅ Live in seconds!

---

## 📝 Environment Variables (if needed)

Create `.env.local`:
```
VITE_API_URL=https://api.example.com
```

Then use in code:
```typescript
const API_URL = import.meta.env.VITE_API_URL
```

---

## 🔍 Verification Checklist

Before submitting, verify:

- ✅ Project builds without errors: `bun run build`
- ✅ Dev server runs: `bun run dev`
- ✅ All 2 pages work (Dashboard, Products)
- ✅ Add/Edit/Delete products works
- ✅ Search bar filters correctly
- ✅ Out of stock styling displays
- ✅ Responsive on mobile
- ✅ Code pushed to GitHub (Public)
- ✅ Live URL working

---

## 📋 Final Submission

Provide these 3 links to your instructor:

1. **GitHub Repository:**
   ```
   https://github.com/YOUR_USERNAME/inventory-management
   ```

2. **Live Website (Vercel):**
   ```
   https://inventory-management.vercel.app
   ```

3. **Live Website (Netlify - Optional):**
   ```
   https://inventory-management.netlify.app
   ```

---

## 🆘 Troubleshooting

### Build fails
```bash
bun install
bun run build
```

### Dev server won't start
```bash
bun run dev
# Check: http://localhost:5173
```

### Deployment fails
- Ensure `.gitignore` excludes `node_modules/`
- Check `package.json` has correct build script
- Verify `dist/` is removed from git

---

## 📚 Resources

- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [React Router Docs](https://reactrouter.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [TypeScript Docs](https://www.typescriptlang.org/)

---

**Good luck with your submission! 🎉**
