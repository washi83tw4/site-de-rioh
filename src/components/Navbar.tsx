import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ShoppingBag, Heart, User, LogOut, ShieldCheck, Cpu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProfileAvatar } from './ProfileAvatar';

export const Navbar: React.FC = () => {
  const { 
    activeRoute, 
    navigateTo, 
    cart, 
    favorites, 
    currentUser, 
    logout, 
    searchQuery, 
    setSearchQuery 
  } = useApp();

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [mobileSearchActive, setMobileSearchActive] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setMobileSearchActive(false);
    navigateTo('products');
  };

  const handleClearSearch = () => {
    setLocalSearch('');
    setSearchQuery('');
    setMobileSearchActive(false);
    navigateTo('products');
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-neutral-100/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
          
          {/* Brand Logo */}
          <button 
            id="btn-nav-logo"
            onClick={() => {
              setLocalSearch('');
              setSearchQuery('');
              navigateTo('home');
            }}
            className="flex items-center gap-2 text-left cursor-pointer group"
          >
            <div className="flex h-8.5 w-8.5 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-gray-950 text-white shadow-sm transition-transform duration-300 group-hover:scale-105 active:scale-95">
              <Cpu className="h-4.5 w-4.5 sm:h-5 w-5" />
            </div>
            <div>
              <span className="block font-sans text-sm sm:text-xl font-black tracking-tight text-gray-950">
                AURA<span className="text-gray-400 font-medium">.tech</span>
              </span>
              <span className="hidden sm:block text-[8px] font-mono tracking-widest text-gray-400 uppercase leading-none mt-0.5">
                Premium Accessories
              </span>
            </div>
          </button>

          {/* Search Bar - Desktop Sophisticated Layout */}
          <form 
            id="form-nav-search"
            onSubmit={handleSearchSubmit} 
            className="hidden md:flex max-w-md w-full mx-8 relative"
          >
            <input
              id="input-nav-search-desktop"
              type="text"
              placeholder="Pesquisar acessórios premium..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full h-11 pl-11 pr-14 bg-neutral-50 border border-neutral-200/80 rounded-full text-xs text-gray-950 placeholder:text-gray-400 focus:outline-none focus:border-gray-950 focus:bg-white transition-all duration-250 shadow-xs"
            />
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" />
            {localSearch && (
              <button 
                type="button"
                onClick={handleClearSearch}
                className="absolute right-4 top-3.5 text-[10px] font-mono uppercase tracking-wider text-gray-400 hover:text-gray-950 cursor-pointer"
              >
                Limpar
              </button>
            )}
          </form>

          {/* Dynamic Navigation Links & Mobile Toggles */}
          <nav className="flex items-center gap-1 sm:gap-6 md:gap-8">
            
            {/* Products (Shop Link) */}
            <button
              id="nav-link-products"
              onClick={() => navigateTo('products')}
              className={`text-xs sm:text-sm font-semibold tracking-tight transition-colors px-2 h-16 flex items-center justify-center relative cursor-pointer ${
                activeRoute === 'products' ? 'text-gray-950' : 'text-gray-400 hover:text-gray-950'
              }`}
            >
              Produtos
              {activeRoute === 'products' && (
                <motion.div 
                  layoutId="activeTabIndicator" 
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-950" 
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            {/* Micro Trigger Mobile Search Icon */}
            <button
              onClick={() => setMobileSearchActive(!mobileSearchActive)}
              className="flex md:hidden p-2 text-gray-400 hover:text-gray-950 transition-colors duration-200 cursor-pointer"
              title="Pesquisar"
            >
              <Search className="h-4.5 w-4.5 text-gray-950" />
            </button>

            {/* Favorites Icon */}
            <button
              id="nav-link-favorites"
              onClick={() => navigateTo('favorites')}
              className="relative p-2 text-gray-400 hover:text-gray-950 transition-colors duration-200 cursor-pointer flex items-center justify-center"
              title="Favoritos"
            >
              <Heart className={`h-4.5 w-4.5 sm:h-5 sm:w-5 ${favorites.length > 0 ? 'fill-rose-500 text-rose-500' : 'text-gray-950'}`} />
              {favorites.length > 0 && (
                <span className="absolute top-1 right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-500 text-[8px] font-bold text-white shadow-xs">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Cart with Mini Badge */}
            <button
              id="nav-link-cart"
              onClick={() => navigateTo('cart')}
              className="relative p-1.5 sm:p-2 text-gray-400 hover:text-gray-950 transition-colors duration-200 flex items-center gap-1 bg-neutral-50 border border-neutral-100 rounded-full hover:bg-neutral-100 px-2 py-1.5 sm:px-4 sm:py-2 shrink-0 cursor-pointer"
              title="Carrinho"
            >
              <ShoppingBag className="h-4 w-4 text-gray-950" />
              <span className="text-xs font-mono font-bold text-gray-950 hidden sm:block">
                {cartCount > 0 ? `R$ ${cartTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : 'Vazio'}
              </span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gray-950 text-[8px] font-bold text-white shadow-xs animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth Display or Dropdown */}
            {currentUser ? (
              <div className="flex items-center gap-1 group relative py-4 pl-1 border-l border-neutral-100">
                <button
                  id="btn-nav-profile"
                  onClick={() => navigateTo('profile')}
                  className="flex items-center gap-1.5 pl-1.5 text-left outline-none cursor-pointer"
                >
                  <ProfileAvatar className="h-7.5 w-7.5 sm:h-9 sm:w-9" name={currentUser.name} avatarUrl={currentUser.avatarUrl} />
                  <div className="hidden lg:block text-left">
                    <span className="block text-xs font-bold text-gray-950 leading-none truncate max-w-[80px]">
                      {currentUser.name.split(' ')[0]}
                    </span>
                    <span className="block text-[8px] font-mono text-gray-400 mt-0.5 uppercase tracking-wide">
                      {currentUser.isAdmin ? 'Admin' : 'Perfil'}
                    </span>
                  </div>
                </button>

                {/* Hover Settings Drawer on Desktop */}
                <div className="absolute right-0 top-16 w-52 origin-top-right rounded-2xl bg-white p-1.5 shadow-xl border border-neutral-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 text-left">
                  <button
                    id="dropdown-item-profile"
                    onClick={() => navigateTo('profile')}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-gray-700 hover:bg-neutral-50 hover:text-gray-950 transition-colors cursor-pointer"
                  >
                    <User className="h-4 w-4 text-gray-400" />
                    Minha Conta
                  </button>
                  
                  {currentUser.isAdmin && (
                    <button
                      id="dropdown-item-admin"
                      onClick={() => navigateTo('admin')}
                      className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-violet-700 hover:bg-violet-50 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="h-4 w-4 text-violet-400" />
                      Painel Admin
                    </button>
                  )}

                  <hr className="my-1 border-neutral-100" />

                  <button
                    id="dropdown-item-logout"
                    onClick={logout}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4 text-rose-400" />
                    Sair da Conta
                  </button>
                </div>
              </div>
            ) : (
              <button
                id="nav-link-login"
                onClick={() => navigateTo('login')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-bold text-white bg-gray-950 hover:bg-black rounded-full transition-all duration-200 shadow-sm cursor-pointer ml-1 active:scale-95 shrink-0"
              >
                <User className="h-3.5 w-3.5" />
                <span>Entrar</span>
              </button>
            )}

          </nav>
        </div>
        
        {/* Expandable Mobile Search Panel with pristine slide animations */}
        <AnimatePresence>
          {mobileSearchActive && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-neutral-100 bg-white shadow-xs"
            >
              <div className="py-2.5 px-4">
                <form id="form-nav-search-mobile" onSubmit={handleSearchSubmit} className="relative w-full">
                  <input
                    id="input-nav-search-mobile"
                    type="text"
                    placeholder="Pesquisar acessórios premium..."
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    className="w-full h-9 pl-9 pr-8 bg-neutral-50 border border-neutral-200/80 rounded-lg text-xs text-gray-950 focus:outline-none focus:border-gray-950 focus:bg-white transition-all duration-200"
                  />
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" />
                  {localSearch && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      className="absolute right-2.5 top-2.5 text-[9px] font-mono tracking-wider font-semibold text-gray-400 hover:text-gray-900 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
