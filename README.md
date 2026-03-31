# 📦 Inventory Management System

โปรเจกต์ระบบจัดการสต๊อกสินค้า สร้างด้วย React, TypeScript, Vite และ Tailwind CSS

## 🎯 วัตถุประสงค์

ประเมินความเข้าใจในการสร้างแอปพลิเคชันด้วย React + TypeScript โดยครอบคลุม:
- การใช้ react-router-dom สำหรับ Routing
- Custom Hooks สำหรับจัดการ State
- Array Methods (reduce, map, filter) สำหรับประมวลผลข้อมูล
- Tailwind CSS สำหรับ UI/UX

## ✨ ฟีเจอร์

### 📊 Dashboard (/)
- แสดงจำนวนรายการสินค้าทั้งหมด
- คำนวณมูลค่ารวมของสต๊อก (price × quantity)
- นับจำนวนสินค้าที่หมด (Out of Stock)
- เพื่อเป็นภาพรวมการจัดการสต๊อก

### 📝 หน้าจัดการสินค้า (/products)
- **ฟอร์มเพิ่มสินค้า**: ชื่อสินค้า, ราคา, จำนวนเริ่มต้น
- **รายการสินค้า**: แสดงเป็นการ์ด (Card)
- **ประมวลผล**:
  - [+] เพิ่มจำนวนสต๊อก (ทีละ 1)
  - [-] ลดจำนวนสต๊อก (ทีละ 1)
  - [ลบ] ลบสินค้า
- **ค้นหา**: กรองสินค้าแบบ Real-time
- **Conditional Styling**: สินค้าหมด (quantity = 0) ใช้พื้นหลังสีแดง

## 🛠️ โครงสร้างโปรเจกต์

```
src/
├── types.ts                 # Interface Product
├── hooks/
│   └── useInventory.ts      # Custom Hook
├── pages/
│   ├── Dashboard.tsx        # หน้า Dashboard
│   └── Products.tsx         # หน้าจัดการสินค้า
├── App.tsx                  # Root Component + Router
├── main.tsx                 # Entry Point
└── index.css                # Tailwind CSS
```

## 🚀 การติดตั้งและเรียกใช้

### 1. ติดตั้ง Dependencies
```bash
npm install
# หรือ
yarn install
# หรือ
bun install
```

### 2. เรียกใช้ Development Server
```bash
npm run dev
# จากนั้นเข้า http://localhost:5173
```

### 3. Build สำหรับ Production
```bash
npm run build
npm run preview
```

## 📱 Responsive Design

แอปพลิเคชันรองรับทั้ง Desktop และ Mobile:
- Grid Columns: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Flexible Navbar
- Touch-friendly Buttons

## 🎨 Tailwind CSS Classes

ใช้ Tailwind CSS Utilities ทั้งหมด:
- `bg-blue-600` - Navigation Bar
- `bg-red-50` - สินค้าหมด (Out of Stock)
- `hover:bg-blue-600` - Button Hover Effects
- `focus:ring-2 focus:ring-blue-500` - Form Focus

## 📐 Interface Structure

```typescript
export interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
```

## 🔧 Custom Hook: useInventory

```typescript
const {
  products,           // Product[]
  addProduct,         // (name, price, quantity) => void
  updateQuantity,     // (id, delta) => void
  deleteProduct,      // (id) => void
  getTotalInventoryValue, // () => number
  getTotalItems,      // () => number
  getOutOfStockCount, // () => number
} = useInventory();
```

## 🧪 Array Methods ที่ใช้

- `reduce()`: คำนวณมูลค่ารวม
- `map()`: แสดงรายการสินค้า
- `filter()`: ค้นหาและนับสินค้าหมด

## 📦 Dependencies

- **react**: ^19.0.0
- **react-dom**: ^19.0.0
- **react-router-dom**: ^7.13.1
- **tailwindcss**: 3
- **TypeScript**: ^5.6.0
- **Vite**: ^6.0.0

## 🌐 Deploy

### Vercel
```bash
# 1. Push to GitHub
git push origin main

# 2. ไปยัง https://vercel.com
# 3. Import โปรเจกต์จาก GitHub
# 4. Vercel จะ Auto Deploy
```

### Netlify
```bash
# 1. Build
npm run build

# 2. Drag & Drop `dist/` folder ไปยัง https://netlify.com
# หรือ connect GitHub repository
```

## 📝 ข้อกำหนด

- ✅ TypeScript Interface สำหรับ Product
- ✅ Custom Hook useInventory
- ✅ React Router DOM (2 Pages)
- ✅ Form Input & Submit
- ✅ CRUD Operations (Create, Read, Update, Delete)
- ✅ Array Methods (reduce, map, filter)
- ✅ Tailwind CSS Styling
- ✅ Search Bar (Real-time Filter)
- ✅ Conditional Styling (Out of Stock)
- ✅ Responsive Design

## 👨‍💻 Author

สร้างตามโปรเจกต์การศึกษา (Homework) ด้วย ❤️

## 📞 Support

หากมีปัญหาใด ๆ สามารถเปิด Issue หรือติดต่อได้

---

**Happy Coding! 🚀**
