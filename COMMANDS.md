# 📋 Quick Reference

## 🚀 Common Commands

```bash
# Install dependencies
bun install

# Start development server (http://localhost:5173)
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

## 📂 Project Structure

```
HW01/
├── src/
│   ├── types.ts                 # Product interface
│   ├── hooks/
│   │   └── useInventory.ts      # State management hook
│   ├── pages/
│   │   ├── Dashboard.tsx        # Summary page (/)
│   │   └── Products.tsx         # Management page (/products)
│   ├── App.tsx                  # Router setup
│   ├── main.tsx                 # Entry point
│   ├── App.css                  # App styles
│   └── index.css                # Tailwind base styles
├── dist/                        # Production build (auto-generated)
├── package.json                 # Dependencies
├── vite.config.ts               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── tsconfig.json                # TypeScript configuration
├── README.md                    # Project documentation
├── DEPLOYMENT.md                # Deployment guide
└── COMMANDS.md                  # This file
```

## 🎯 Features Implemented

### Dashboard (/)
- 📊 Total items count
- 💰 Total inventory value
- 🚨 Out of stock count
- 📦 Product overview cards

### Products (/products)
- ➕ Add new products (form)
- 📋 Display products (cards)
- 🔍 Real-time search
- 🎮 Inventory controls:
  - [+] Increase quantity
  - [-] Decrease quantity
  - [Delete] Remove product
- 🎨 Conditional styling (red for out of stock)

## 💻 Technology Stack

- **React** 19
- **TypeScript** 5.6
- **Vite** 6.0
- **React Router** 7.13
- **Tailwind CSS** 4.2
- **PostCSS** 8.5

## 🔑 Key Hooks & Functions

### useInventory Hook

```typescript
const {
  products,
  addProduct,
  updateQuantity,
  deleteProduct,
  getTotalInventoryValue,
  getTotalItems,
  getOutOfStockCount,
} = useInventory();
```

### Array Methods Used

- `reduce()` - Sum inventory value
- `map()` - Render product list
- `filter()` - Search products & count out of stock

## 📱 Responsive Breakpoints

- **Mobile:** 1 column
- **Tablet (md):** 2 columns
- **Desktop (lg):** 3 columns

## 🎨 Color Scheme

- **Primary:** Blue (bg-blue-600)
- **Success:** Green (bg-green-500)
- **Warning:** Orange (bg-orange-500)
- **Danger:** Red (bg-red-500)
- **Out of Stock:** Light Red (bg-red-50)

## 🧪 Testing

```bash
# Check TypeScript errors
bun run build

# Run dev server with hot reload
bun run dev
```

## 📦 Build Output

```
dist/
├── assets/
│   ├── index-HASH.js           # Bundle (~244KB)
│   └── index-HASH.css          # Styles (~8KB)
└── index.html                  # Entry point
```

## 🚢 Deployment Checklist

- [ ] Code tested locally (`bun run dev`)
- [ ] Build succeeds (`bun run build`)
- [ ] `.gitignore` configured
- [ ] Code pushed to GitHub
- [ ] Deployed to Vercel/Netlify
- [ ] Live URL tested

## 🔗 Useful Links

- **Vite:** https://vitejs.dev/
- **React:** https://react.dev/
- **TypeScript:** https://www.typescriptlang.org/
- **Tailwind:** https://tailwindcss.com/
- **React Router:** https://reactrouter.com/

## 💡 Tips

1. **Hot Module Replacement (HMR):** Changes auto-reload in dev
2. **Type Safety:** TypeScript catches errors at compile time
3. **Tailwind:** All utilities available as classes
4. **Vercel:** Automatically builds on push to `main` branch
5. **Search:** Real-time filtering with `toLowerCase()`

---

**Everything is ready. Happy coding! 🎉**
