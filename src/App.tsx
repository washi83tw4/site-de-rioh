/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Auth } from './pages/Auth';
import { Profile } from './pages/Profile';
import { Admin } from './pages/Admin';
import { Favorites } from './pages/Favorites';
import { Info, CheckCircle, AlertTriangle, X } from 'lucide-react';

function StorefrontContent() {
  const { activeRoute, toast, clearToast } = useApp();

  // Unified Switch Selector representing active route path
  const renderCurrentPage = () => {
    switch (activeRoute) {
      case 'products':
        return <Products />;
      case 'product-detail':
        return <ProductDetail />;
      case 'cart':
        return <Cart />;
      case 'checkout':
        return <Checkout />;
      case 'login':
        return <Auth />;
      case 'profile':
        return <Profile />;
      case 'admin':
        return <Admin />;
      case 'favorites':
        return <Favorites />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/20 text-gray-900 flex flex-col relative selection:bg-gray-900 selection:text-white">
      
      {/* Dynamic Navigation bar header */}
      <Navbar />

      {/* Main Container screen area */}
      <main className="flex-grow">
        {renderCurrentPage()}
      </main>

      {/* Structured Minimal footer */}
      <Footer />

      {/* GLOBAL NOTIFICATION SYSTEM (TOAST POPUP CARD) */}
      {toast && (
        <div 
          id="toast-global-alert"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 max-w-sm w-full p-4 bg-white border border-gray-150 border-gray-200 rounded-2xl shadow-xl animate-in fade-in slide-in-from-bottom-6 duration-200"
        >
          {/* Dependent icon based on alert severity */}
          {toast.type === 'success' ? (
            <div className="h-8 w-8 bg-green-50 text-green-600 rounded-full flex items-center justify-center flex-shrink-0 border border-green-100">
              <CheckCircle className="h-4.5 w-4.5" />
            </div>
          ) : toast.type === 'error' ? (
            <div className="h-8 w-8 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center flex-shrink-0 border border-rose-100">
              <AlertTriangle className="h-4.5 w-4.5" />
            </div>
          ) : (
            <div className="h-8 w-8 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center flex-shrink-0 border border-blue-100">
              <Info className="h-4.5 w-4.5" />
            </div>
          )}

          <div className="flex-grow text-left">
            <span className="block text-xs font-semibold text-gray-900">Aviso do Sistema</span>
            <span className="block text-[11px] text-gray-500 mt-0.5 leading-tight">{toast.message}</span>
          </div>

          <button 
            id="toast-close-btn"
            onClick={clearToast}
            className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <StorefrontContent />
    </AppProvider>
  );
}

