import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  products: Product[];
  onAddProduct: (p: Omit<Product, 'id'>) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
  onDeleteProduct: (id: string) => void;
}

const LOW = 10;

export function Products({ products, onAddProduct, onUpdateQuantity, onDeleteProduct }: Props) {
  const [form, setForm] = useState({ name:'', category:'', quantity:0, price:0, unit:'piece' });
  const [search, setSearch] = useState('');

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const totalValue = filtered.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  return (
    <div className="space-y-8 p-6 sm:p-8">

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">Product Inventory</h2>
        <p className="text-lg text-slate-600">
          <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
            {filtered.length} of {products.length}
          </span>
          <span className="mx-2 text-slate-300">•</span>
          <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium">
            Total ฿{totalValue.toLocaleString()}
          </span>
        </p>
      </div>

      {/* Search Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">🔍</span>
          <label className="text-sm font-semibold text-slate-700">Search Products</label>
        </div>
        <div className="relative">
          <input
            placeholder="Type product name or category..."
            value={search}
            onChange={e=>setSearch(e.target.value)}
            className="w-full border border-blue-200 bg-white p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-400 text-base transition-all shadow-sm"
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
            Found <span className="font-semibold text-blue-600">{filtered.length}</span> product{filtered.length !== 1 ? 's' : ''} matching "<span className="font-semibold">{search}</span>"
          </p>
        )}
      </div>

      {/* Form */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-8 rounded-3xl shadow-xl border border-blue-200">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">📝</span>
          <h3 className="text-2xl font-bold text-slate-800">Add New Product</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-2">Product Name</label>
            <input placeholder="e.g., iPhone 15" value={form.name}
              onChange={e=>setForm({...form,name:e.target.value})}
              className="border-2 border-slate-300 hover:border-blue-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-400 transition-all bg-white"/>
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-2">Category</label>
            <input placeholder="e.g., Electronics" value={form.category}
              onChange={e=>setForm({...form,category:e.target.value})}
              className="border-2 border-slate-300 hover:border-blue-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-400 transition-all bg-white"/>
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-2">Quantity</label>
            <input type="number" placeholder="10" value={form.quantity || ''}
              onChange={e=>setForm({...form,quantity:+e.target.value})}
              className="border-2 border-slate-300 hover:border-blue-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-400 transition-all bg-white"/>
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-2">Price (฿)</label>
            <input type="number" placeholder="999" value={form.price || ''}
              onChange={e=>setForm({...form,price:+e.target.value})}
              className="border-2 border-slate-300 hover:border-blue-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-400 transition-all bg-white"/>
          </div>

          <button
            onClick={()=>{
              if(form.name.trim() && form.price > 0 && form.quantity > 0){
                onAddProduct(form);
                setForm({name:'',category:'',quantity:0,price:0,unit:'piece'});
              }
            }}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-bold transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 h-fit self-end px-6 py-3"
          >
            ✨ Add
          </button>
        </div>
      </div>

      {/* Table - Full Width & Centered */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden w-full">
        <div className="overflow-x-auto">
          <table className="w-full">
          <thead className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-slate-700">Product Name</th>
              <th className="text-center px-6 py-4 font-semibold text-slate-700">Quantity</th>
              <th className="text-right px-6 py-4 font-semibold text-slate-700">Price</th>
              <th className="text-center px-6 py-4 font-semibold text-slate-700">Status</th>
              <th className="text-center px-6 py-4 font-semibold text-slate-700">Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(p=>{
              const isLow = p.quantity <= LOW;
              const isOutOfStock = p.quantity === 0;

              return (
                <tr key={p.id}
                  className={`border-b border-slate-100 transition-colors ${
                    isOutOfStock 
                      ? 'bg-red-50 hover:bg-red-100' 
                      : isLow 
                      ? 'bg-yellow-50 hover:bg-yellow-100'
                      : 'bg-white hover:bg-slate-50'
                  }`}>

                  <td className="px-6 py-4 text-slate-900 font-medium">{p.name}</td>

                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button disabled={p.quantity===0}
                        onClick={()=>onUpdateQuantity(p.id,p.quantity-1)}
                        className="px-3 py-1 bg-slate-200 hover:bg-slate-300 disabled:bg-slate-100 disabled:text-slate-400 rounded-md font-bold transition-all disabled:cursor-not-allowed text-slate-900">
                        −
                      </button>
                      <span className={`w-12 text-center font-semibold ${isOutOfStock ? 'text-red-600' : 'text-slate-900'}`}>{p.quantity}</span>
                      <button
                        onClick={()=>onUpdateQuantity(p.id,p.quantity+1)}
                        className="px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded-md font-bold transition-all text-slate-900">
                        +
                      </button>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-right text-slate-900 font-semibold">฿{p.price.toLocaleString()}</td>

                  <td className="px-6 py-4 text-center">
                    <span className={`inline-block px-3 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      isOutOfStock
                        ? 'bg-red-100 text-red-700'
                        : isLow
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {isOutOfStock ? '❌ Out of Stock' :
                       isLow ? '⚠️ Low Stock' : '✓ In Stock'}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <button onClick={()=>onDeleteProduct(p.id)}
                      className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 rounded-lg font-medium transition-all border border-red-200 hover:border-red-300">
                      Delete
                    </button>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">No products found</p>
            <p className="text-slate-400 text-sm">Try adjusting your search criteria</p>
          </div>
        )}
      </div>

    </div>
  );
}