import { useState } from 'react';
import type { Product } from '../types';

export function Dashboard({ products }: { products: Product[] }) {
  const [search, setSearch] = useState('');

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const totalItems = filtered.length;

  const totalValue = filtered.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const outOfStock = filtered.filter(p => p.quantity === 0).length;
  
  const lowStock = filtered.filter(p => p.quantity > 0 && p.quantity <= 10).length;

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Dashboard</h2>
        <p className="text-slate-600">Real-time inventory overview and statistics</p>
      </div>

      {/* Search Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">🔍</span>
          <label className="text-sm font-semibold text-slate-700">Filter Dashboard by Product</label>
        </div>
        <div className="relative">
          <input
            placeholder="Search by name or category to update statistics..."
            value={search}
            onChange={e=>setSearch(e.target.value)}
            className="w-full border border-purple-200 bg-white p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder-slate-400 text-base transition-all shadow-sm"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold text-xl transition-all"
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
        {search && (
          <p className="text-sm text-slate-600 mt-3">
            Showing statistics for <span className="font-semibold text-purple-600">{filtered.length}</span> product{filtered.length !== 1 ? 's' : ''} matching "<span className="font-semibold">{search}</span>"
          </p>
        )}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-sm border border-blue-200 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Total Items</h3>
            <span className="text-3xl">📦</span>
          </div>
          <p className="text-4xl font-extrabold text-blue-900">{totalItems}</p>
          <p className="text-sm text-blue-600 mt-2">Products in inventory</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-8 rounded-2xl shadow-sm border border-emerald-200 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">Total Value</h3>
            <span className="text-3xl">💰</span>
          </div>
          <p className="text-4xl font-extrabold text-emerald-900">฿{(totalValue / 1000).toFixed(1)}K</p>
          <p className="text-sm text-emerald-600 mt-2">Total inventory value</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-8 rounded-2xl shadow-sm border border-yellow-200 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-yellow-600 uppercase tracking-wide">Low Stock</h3>
            <span className="text-3xl">⚠️</span>
          </div>
          <p className="text-4xl font-extrabold text-yellow-900">{lowStock}</p>
          <p className="text-sm text-yellow-600 mt-2">Products below threshold</p>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 p-8 rounded-2xl shadow-sm border border-red-200 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-red-600 uppercase tracking-wide">Out of Stock</h3>
            <span className="text-3xl">❌</span>
          </div>
          <p className="text-4xl font-extrabold text-red-900">{outOfStock}</p>
          <p className="text-sm text-red-600 mt-2">Products to reorder</p>
        </div>

      </div>

      {outOfStock > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
          <div className="flex items-start gap-4">
            <span className="text-2xl">⚡</span>
            <div>
              <h4 className="font-semibold text-red-900 mb-1">Action Required</h4>
              <p className="text-red-700">You have {outOfStock} product{outOfStock > 1 ? 's' : ''} out of stock. Please reorder immediately.</p>
            </div>
          </div>
        </div>
      )}

      {lowStock > 0 && outOfStock === 0 && (
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
          <div className="flex items-start gap-4">
            <span className="text-2xl">📌</span>
            <div>
              <h4 className="font-semibold text-yellow-900 mb-1">Notice</h4>
              <p className="text-yellow-700">{lowStock} product{lowStock > 1 ? 's' : ''} {lowStock > 1 ? 'are' : 'is'} running low on stock.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}