import React, { useState } from 'react';
import { useApp } from '../store/AppContext';

const AdminPanel = ({ lang, isOpen, setIsOpen }) => {
  const { products, supportMessages, orders, addProduct, removeProduct } = useApp();
  const [activeTab, setActiveTab] = useState('orders');
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    specs: '',
    image: '',
  });
  const [productAdded, setProductAdded] = useState(false);

  const tabs = [
    { id: 'orders', label: lang === 'en' ? 'Orders' : lang === 'ru' ? 'Заказы' : 'Buyurtmalar', icon: '📦' },
    { id: 'support', label: lang === 'en' ? 'Support' : lang === 'ru' ? 'Поддержка' : "Yordam", icon: '💬' },
    { id: 'products', label: lang === 'en' ? 'Products' : lang === 'ru' ? 'Товары' : 'Mahsulotlar', icon: '📱' },
    { id: 'add-product', label: lang === 'en' ? 'Add Product' : lang === 'ru' ? 'Добавить товар' : "Mahsulot qo'shish", icon: '➕' },
  ];

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name.trim() || !newProduct.price) return;
    addProduct({
      name: newProduct.name.trim(),
      price: Number(newProduct.price),
      specs: newProduct.specs.trim(),
      image: newProduct.image.trim() || 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop',
    });
    setNewProduct({ name: '', price: '', specs: '', image: '' });
    setProductAdded(true);
    setTimeout(() => setProductAdded(false), 3000);
  };

  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleString(lang === 'ru' ? 'ru-RU' : lang === 'uz' ? 'uz-UZ' : 'en-US');
    } catch {
      return iso;
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={() => setIsOpen(false)} />
      <div className="fixed inset-x-0 top-0 z-50 h-full w-full max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden animate-admin-slide">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-[#003366] to-[#001a33]">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00CED1" strokeWidth="2" strokeLinecap="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
              </svg>
              <h2 className="font-bold text-white text-base">
                {lang === 'en' ? 'Admin Panel' : lang === 'ru' ? 'Панель администратора' : "Admin paneli"}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-gray-400">{products.length} {lang === 'en' ? 'products' : lang === 'ru' ? 'товаров' : "mahsulot"}</span>
              <button type="button" onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-100 bg-gray-50/80">
            {tabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-5 py-3 text-xs font-semibold transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'text-[#00CED1] border-[#00CED1] bg-white'
                    : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="text-sm">{tab.icon}</span>
                {tab.label}
                {tab.id === 'orders' && orders.length > 0 && (
                  <span className="w-4 h-4 rounded-full bg-[#00CED1] text-white text-[8px] font-bold flex items-center justify-center">{orders.length}</span>
                )}
                {tab.id === 'support' && supportMessages.length > 0 && (
                  <span className="w-4 h-4 rounded-full bg-orange-400 text-white text-[8px] font-bold flex items-center justify-center">{supportMessages.length}</span>
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <h3 className="text-sm font-bold text-[#003366] mb-4 flex items-center gap-2">
                  <span>📦</span>
                  {lang === 'en' ? 'Order History' : lang === 'ru' ? 'История заказов' : "Buyurtmalar tarixi"}
                </h3>
                {orders.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-xl">
                    <div className="text-4xl mb-3 opacity-30">📋</div>
                    <p className="text-gray-400 text-sm font-medium">
                      {lang === 'en' ? 'No orders yet' : lang === 'ru' ? 'Еще нет заказов' : "Hali buyurtmalar yo'q"}
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      {lang === 'en' ? 'Orders will appear here after customers checkout.' : lang === 'ru' ? 'Заказы появятся после оформления покупки.' : "Buyurtmalar mijozlar to'lovni amalga oshirgandan so'ng paydo bo'ladi."}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div key={order.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-gray-400 bg-gray-100 px-2 py-0.5 rounded">#{order.id.toString().slice(-8)}</span>
                            <span className="text-[10px] text-gray-400">{formatDate(order.date)}</span>
                          </div>
                          <span className="text-sm font-extrabold text-[#00CED1]">${order.total.toFixed(2)}</span>
                        </div>
                        <div className="space-y-2">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex items-center gap-3 text-xs">
                              <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                                <img src={item.image} alt={item.name?.en || ''} className="max-h-6 max-w-full object-contain" />
                              </div>
                              <span className="flex-1 text-gray-700 font-medium truncate">{item.name?.[lang] || item.name?.en}</span>
                              <span className="text-gray-400">×{item.qty}</span>
                              <span className="text-gray-600 font-semibold">${(item.price * item.qty).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Support Tab */}
            {activeTab === 'support' && (
              <div>
                <h3 className="text-sm font-bold text-[#003366] mb-4 flex items-center gap-2">
                  <span>💬</span>
                  {lang === 'en' ? 'Support Requests' : lang === 'ru' ? 'Запросы в поддержку' : "Yordam so'rovlari"}
                </h3>
                {supportMessages.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-xl">
                    <div className="text-4xl mb-3 opacity-30">✉️</div>
                    <p className="text-gray-400 text-sm font-medium">
                      {lang === 'en' ? 'No support messages yet' : lang === 'ru' ? 'Нет сообщений' : "Xabarlar yo'q"}
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      {lang === 'en' ? 'Customer messages will appear here.' : lang === 'ru' ? 'Сообщения клиентов появятся здесь.' : "Mijoz xabarlari bu yerda ko'rinadi."}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {supportMessages.map(msg => (
                      <div key={msg.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm text-[#003366]">{msg.name}</span>
                              <span className="text-[10px] bg-green-100 text-green-600 px-1.5 py-0.5 rounded-full font-medium">
                                {msg.status === 'new' ? (lang === 'en' ? 'New' : lang === 'ru' ? 'Новый' : 'Yangi') : msg.status}
                              </span>
                            </div>
                            <a href={`mailto:${msg.email}`} className="text-[11px] text-gray-400 hover:text-[#00CED1] transition-colors">{msg.email}</a>
                          </div>
                          <span className="text-[10px] text-gray-400 flex-shrink-0">{formatDate(msg.timestamp)}</span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 rounded-lg p-3">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Products Tab */}
            {activeTab === 'products' && (
              <div>
                <h3 className="text-sm font-bold text-[#003366] mb-4 flex items-center gap-2">
                  <span>📱</span>
                  {lang === 'en' ? 'All Products' : lang === 'ru' ? 'Все товары' : "Barcha mahsulotlar"}
                  <span className="text-[10px] font-normal text-gray-400 ml-1">({products.length})</span>
                </h3>
                <div className="space-y-2">
                  {products.map(product => {
                    const isCustom = String(product.id).startsWith('custom-');
                    return (
                      <div key={product.id} className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                        <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                          <img
                            src={product.image || 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=100&h=100&fit=crop'}
                            alt={product.name?.en || ''}
                            className="max-h-8 max-w-full object-contain"
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#003366] truncate">{product.name?.[lang] || product.name?.en}</p>
                          <div className="flex items-center gap-2 text-[10px] text-gray-400">
                            <span>${product.price}</span>
                            {isCustom && (
                              <span className="px-1.5 py-0.5 bg-[#00CED1]/10 text-[#00CED1] rounded-full font-medium">custom</span>
                            )}
                          </div>
                        </div>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(
                                lang === 'en' ? `Delete "${product.name?.en || ''}"?` :
                                lang === 'ru' ? `Удалить "${product.name?.ru || product.name?.en || ''}"?` :
                                `"${product.name?.uz || product.name?.en || ''}" ni o'chirish?`
                              )) {
                                removeProduct(product.id);
                              }
                            }}
                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                            title={lang === 'en' ? 'Delete' : lang === 'ru' ? 'Удалить' : "O'chirish"}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Add Product Tab */}
            {activeTab === 'add-product' && (
              <div>
                <h3 className="text-sm font-bold text-[#003366] mb-4 flex items-center gap-2">
                  <span>➕</span>
                  {lang === 'en' ? 'Add New Product' : lang === 'ru' ? 'Добавить новый товар' : "Yangi mahsulot qo'shish"}
                </h3>
                <div className="max-w-lg">
                  <form onSubmit={handleAddProduct} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        {lang === 'en' ? 'Product Name' : lang === 'ru' ? 'Название товара' : "Mahsulot nomi"}
                      </label>
                      <input
                        type="text"
                        value={newProduct.name}
                        onChange={e => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                        required
                        placeholder={lang === 'en' ? 'e.g. iPhone 17 Pro' : lang === 'ru' ? 'например iPhone 17 Pro' : "masalan iPhone 17 Pro"}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        {lang === 'en' ? 'Price ($)' : lang === 'ru' ? 'Цена ($)' : "Narxi ($)"}
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={newProduct.price}
                        onChange={e => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                        required
                        placeholder="999"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        {lang === 'en' ? 'Specs / Description' : lang === 'ru' ? 'Характеристики' : "Xususiyatlari"}
                      </label>
                      <input
                        type="text"
                        value={newProduct.specs}
                        onChange={e => setNewProduct(prev => ({ ...prev, specs: e.target.value }))}
                        placeholder={lang === 'en' ? 'e.g. 6.9" OLED, A19, 256GB, 48MP' : lang === 'ru' ? 'например 6.9" OLED, A19, 256ГБ, 48МП' : "masalan 6.9\" OLED, A19, 256GB, 48MP"}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        {lang === 'en' ? 'Image URL (optional)' : lang === 'ru' ? 'URL изображения (необязательно)' : "Rasm URL (ixtiyoriy)"}
                      </label>
                      <input
                        type="url"
                        value={newProduct.image}
                        onChange={e => setNewProduct(prev => ({ ...prev, image: e.target.value }))}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-[#00CED1] to-[#4169E1] hover:from-[#00B8BF] hover:to-[#3658C9] text-white font-bold text-sm rounded-xl transition-all active:scale-95 shadow-md shadow-[#00CED1]/20 flex items-center justify-center gap-2"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                      {lang === 'en' ? 'Add Product' : lang === 'ru' ? 'Добавить товар' : "Mahsulot qo'shish"}
                    </button>
                  </form>

                  {productAdded && (
                    <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="text-sm font-medium text-green-700">
                        {lang === 'en' ? 'Product added successfully! It now appears in the store.' : lang === 'ru' ? 'Товар успешно добавлен!' : "Mahsulot muvaffaqiyatli qo'shildi!"}
                      </span>
                    </div>
                  )}

                  {/* Product Preview */}
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                      {lang === 'en' ? 'Preview' : lang === 'ru' ? 'Предпросмотр' : "Ko'rinishi"}
                    </h4>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="w-14 h-14 rounded-lg bg-white flex items-center justify-center overflow-hidden shadow-sm">
                        <img
                          src={newProduct.image || 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=100&h=100&fit=crop'}
                          alt="Preview"
                          className="max-h-12 max-w-full object-contain"
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=100&h=100&fit=crop'; }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#003366] truncate">{newProduct.name || (lang === 'en' ? 'Product Name' : lang === 'ru' ? 'Название' : "Nomi")}</p>
                        <p className="text-xs text-gray-400 truncate">{newProduct.specs || (lang === 'en' ? 'Specs' : lang === 'ru' ? 'Характеристики' : "Xususiyatlari")}</p>
                        <p className="text-sm font-extrabold text-[#00CED1] mt-0.5">${newProduct.price || '0'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes admin-slide {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-admin-slide { animation: admin-slide 0.3s ease-out; }
        @media (max-width: 768px) {
          .animate-admin-slide {
            animation: admin-slide 0.25s ease-out;
          }
        }
      `}</style>
    </>
  );
};

export default AdminPanel;
