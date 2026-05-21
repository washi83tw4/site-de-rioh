import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Category } from '../types';
import { Search, SlidersHorizontal, ArrowUpDown, X, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Products: React.FC = () => {
  const { products, searchQuery, setSearchQuery } = useApp();

  // Local Filter States
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(2500);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('recommended');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Available categories options
  const categoryOptions: { value: Category | 'all'; label: string }[] = [
    { value: 'all', label: 'Todos os Itens' },
    { value: 'capinhas', label: 'Capinhas' },
    { value: 'peliculas', label: 'Películas' },
    { value: 'carregadores', label: 'Carregadores' },
    { value: 'fones', label: 'Fones & Áudio' },
    { value: 'smartwatches', label: 'Smartwatches' },
    { value: 'gadgets', label: 'Gadgets' },
    { value: 'premium', label: 'Linha Premium' }
  ];

  // Reset filters
  const handleResetFilters = () => {
    setSelectedCategory('all');
    setMaxPrice(2500);
    setOnlyInStock(false);
    setSortBy('recommended');
    setSearchQuery('');
  };

  // Perform search and filtering via useMemo (super optimal)
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search Query
        if (searchQuery.trim() !== '') {
          const query = searchQuery.toLowerCase().trim();
          const matchName = p.name.toLowerCase().includes(query);
          const matchDesc = p.description.toLowerCase().includes(query);
          const matchCat = p.category.toLowerCase().includes(query);
          if (!matchName && !matchDesc && !matchCat) return false;
        }

        // Category Filter
        if (selectedCategory !== 'all') {
          if (p.category !== selectedCategory) return false;
        }

        // Price Cap
        if (p.price > maxPrice) return false;

        // Stock restriction
        if (onlyInStock && p.stock <= 0) return false;

        return true;
      })
      .sort((a, b) => {
        // Sorting mechanics
        switch (sortBy) {
          case 'price_asc':
            return a.price - b.price;
          case 'price_desc':
            return b.price - a.price;
          case 'rating_desc':
            return b.rating - a.rating;
          case 'recommended':
          default:
            // Featured items first, then by rating
            if (a.featured && !b.featured) return -1;
            if (!a.featured && b.featured) return 1;
            return b.rating - a.rating;
        }
      });
  }, [products, searchQuery, selectedCategory, maxPrice, onlyInStock, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-5 sm:py-10 font-sans">
      
      {/* Page Title & Search Status bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 sm:mb-8 text-left">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 font-display">
            Catálogo de Engenharia
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5 font-sans">
            {filteredProducts.length === 1 
              ? '1 acessório de alto padrão encontrado' 
              : `${filteredProducts.length} acessórios de alto padrão encontrados`}
          </p>
        </div>

        {/* Live Active filter tags */}
        {(selectedCategory !== 'all' || searchQuery || onlyInStock || maxPrice < 2500) && (
          <button
            id="btn-clear-all-filters"
            onClick={handleResetFilters}
            className="self-start sm:self-center text-[10px] font-mono font-bold text-gray-950 hover:bg-gray-100 flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-full cursor-pointer transition-all active:scale-95"
          >
            <X className="h-2.5 w-2.5" /> Limpar filtros ativos
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
        
        {/* SIDEBAR FOR FILTER - Desktop */}
        <aside className="hidden lg:col-span-3 lg:flex flex-col gap-6 bg-white p-6 rounded-2xl border border-gray-100 sticky top-28 shadow-xs">
          
          {/* Category selection */}
          <div className="text-left">
            <span className="block text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 mb-3 block">
              Categorias
            </span>
            <div className="flex flex-col gap-1.5">
              {categoryOptions.map((opt) => (
                <button
                  id={`filter-cat-${opt.value}`}
                  key={opt.value}
                  onClick={() => setSelectedCategory(opt.value)}
                  className={`w-full text-left text-xs py-2 px-3 rounded-xl transition-all font-medium ${
                    selectedCategory === opt.value
                      ? 'bg-gray-950 text-white font-bold shadow-xs'
                      : 'text-gray-600 hover:text-gray-950 hover:bg-neutral-50 bg-transparent'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Price Range Slider */}
          <div className="text-left">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block">
                Preço Máximo
              </span>
              <span className="text-xs font-bold text-gray-950 font-mono">
                {maxPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>
            <input
              id="slider-filter-price-desktop"
              type="range"
              min="50"
              max="2500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-gray-950 h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-gray-400 font-mono mt-1">
              <span>R$ 50</span>
              <span>R$ 2.500</span>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Availability */}
          <div className="text-left">
            <span className="block text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 mb-3 block">
              Disponibilidade
            </span>
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <input
                id="checkbox-filter-stock-desktop"
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="h-4 w-4 rounded border-gray-200 text-gray-950 focus:ring-gray-950 cursor-pointer accent-gray-950"
              />
              <span className="text-xs font-medium text-gray-600 group-hover:text-gray-950 transition-colors">
                Esconder esgotados
              </span>
            </label>
          </div>

        </aside>

        {/* CENTRAL PRODUCT GALLERY VIEW */}
        <main className="lg:col-span-9 flex flex-col gap-4 sm:gap-6">
          
          {/* Controls Bar */}
          <div className="flex flex-row items-center justify-between gap-2 p-2 sm:p-3 border border-gray-100 bg-white/80 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.01)] rounded-xl sm:rounded-2xl">
            
            {/* Search input inside Products catalog */}
            <div className="relative flex-grow max-w-xs sm:max-w-md text-left">
              <input
                id="input-catalog-search"
                type="text"
                placeholder="Buscar produtos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-8 sm:h-10 pl-8 pr-4 bg-neutral-50/80 border border-gray-200/80 focus:border-gray-950 focus:bg-white rounded-lg sm:rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none transition-all duration-200"
              />
              <Search className="absolute left-2.5 top-2.5 sm:top-3.5 h-3 sm:h-3.5 w-3 sm:w-3.5 text-gray-400" />
            </div>

            {/* SortBy and Mobile Filters Button */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              
              <button
                id="btn-mobile-filters"
                onClick={() => setMobileFiltersOpen(true)}
                className="flex lg:hidden items-center gap-1 px-2.5 h-8 border border-gray-200 rounded-lg text-xs font-semibold text-gray-800 bg-white hover:bg-neutral-50 active:bg-neutral-100 transition-all cursor-pointer"
              >
                <SlidersHorizontal className="h-3 w-3" /> 
                <span className="hidden min-[350px]:inline">Filtros</span>
              </button>

              <div className="flex items-center gap-1 bg-neutral-50 px-2 sm:px-3 h-8 sm:h-10 rounded-lg sm:rounded-xl border border-gray-100 text-left">
                <ArrowUpDown className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gray-400 shrink-0" />
                <select
                  id="select-catalog-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border-none text-[10px] sm:text-xs font-bold text-gray-800 focus:outline-none cursor-pointer max-w-[90px] min-[380px]:max-w-[130px] sm:max-w-none"
                >
                  <option value="recommended">Recomendados</option>
                  <option value="price_asc">Menor Preço</option>
                  <option value="price_desc">Maior Preço</option>
                  <option value="rating_desc">Mais Bem Avaliados</option>
                </select>
              </div>

            </div>

          </div>

          {/* Product Grid View - Otimizado para Mobile-First com 2 colunas reais no celular */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center text-center py-16 sm:py-24 bg-gray-50/50 border border-dashed border-gray-200 rounded-2xl sm:rounded-3xl p-6 sm:p-8">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-white border border-gray-100 shadow-xs mb-4 sm:mb-6">
                <Tag className="h-5 sm:h-6 w-5 sm:w-6 text-gray-400" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 font-display">Nenhum acessório encontrado</h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1.5 max-w-sm leading-relaxed font-sans">
                Não localizamos produtos correspondentes aos termos ou filtros selecionados. Tente ajustar os filtros ou pesquisar termos diferentes.
              </p>
              <button
                id="btn-empty-reset"
                onClick={handleResetFilters}
                className="mt-5 inline-flex h-9 sm:h-10 items-center justify-center rounded-xl bg-gray-950 hover:bg-black text-white px-5 sm:px-6 text-xs font-semibold tracking-wide transition-all shadow-sm cursor-pointer"
              >
                Redefinir Filtros
              </button>
            </div>
          )}

        </main>
      </div>

      {/* MOBILE FLOATING FILTER DRAWER - Slide over overlay */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setMobileFiltersOpen(false)}
            />

            {/* Slider container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl p-5 sm:p-6 flex flex-col justify-between z-10 text-left"
            >
              <div>
                <div className="flex items-center justify-between mb-5 border-b border-gray-50 pb-3">
                  <h3 className="text-md font-bold text-gray-950 font-display">Ajustar Filtros</h3>
                  <button
                    id="btn-close-mobile-filters"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-1.5 hover:bg-neutral-50 rounded-full cursor-pointer transition-colors"
                  >
                    <X className="h-4 w-4 text-gray-400" />
                  </button>
                </div>

                {/* Categorias */}
                <div className="mb-5 text-left">
                  <span className="block text-[9px] font-mono font-bold tracking-widest uppercase text-gray-400 mb-2.5">
                    Categorias
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {categoryOptions.map((opt) => (
                      <button
                        id={`mobile-cat-${opt.value}`}
                        key={opt.value}
                        onClick={() => setSelectedCategory(opt.value)}
                        className={`text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                          selectedCategory === opt.value
                            ? 'bg-gray-950 text-white font-bold shadow-xs'
                            : 'bg-neutral-50 border border-gray-200/50 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slider Preço */}
                <div className="mb-5 text-left">
                  <div className="flex justify-between mb-2.5 items-center">
                    <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-gray-400 block">
                      Preço Limite
                    </span>
                    <span className="text-xs font-bold text-gray-950 font-mono">
                      Até R$ {maxPrice}
                    </span>
                  </div>
                  <input
                    id="slider-filter-price-mobile"
                    type="range"
                    min="50"
                    max="2500"
                    step="50"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-gray-950"
                  />
                </div>

                {/* Estoque */}
                <div className="text-left">
                  <span className="block text-[9px] font-mono font-bold tracking-widest uppercase text-gray-400 mb-2.5">
                    Estoque
                  </span>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      id="checkbox-filter-stock-mobile"
                      type="checkbox"
                      checked={onlyInStock}
                      onChange={(e) => setOnlyInStock(e.target.checked)}
                      className="rounded border-gray-200 text-gray-950 focus:ring-gray-950 cursor-pointer accent-gray-950 h-4 w-4"
                    />
                    <span className="text-xs font-medium text-gray-600 group-hover:text-gray-950 transition-colors">
                      Apenas disponíveis de imediato
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-2 border-t border-gray-50 pt-4">
                <button
                  id="btn-apply-mobile-filters"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full h-10 bg-gray-950 text-white font-bold text-xs rounded-xl hover:bg-black transition-all active:scale-98 shadow-sm cursor-pointer"
                >
                  Aplicar Filtros
                </button>
                <button
                  onClick={() => {
                    handleResetFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="w-full h-10 bg-transparent hover:bg-neutral-50 text-gray-500 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  Limpar Todos
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
