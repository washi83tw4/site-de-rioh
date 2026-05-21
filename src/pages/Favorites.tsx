import React from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Heart, ArrowRight } from 'lucide-react';

export const Favorites: React.FC = () => {
  const { products, favorites, navigateTo } = useApp();

  // Filter products that are marked as favorite
  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  if (favoriteProducts.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-16 text-center font-sans">
        <div className="mx-auto h-16 w-16 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center text-rose-500 mb-6 shadow-xs animate-pulse">
          <Heart className="h-6 w-6 fill-current" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 font-display">Sua lista está vazia</h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-sm mx-auto leading-relaxed">
          Nenhum item foi adicionado aos seus favoritos. Navegue no catálogo de acessórios premium e selecione seus mimos favoritos pressionando os corações.
        </p>
        <button
          id="btn-favorites-empty-shop"
          onClick={() => navigateTo('products')}
          className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-gray-950 hover:bg-black text-white px-6 text-xs font-bold transition-all cursor-pointer shadow-sm"
        >
          Explorar Produtos
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-6 sm:py-10 font-sans">
      
      {/* Title */}
      <div className="mb-6 sm:mb-8 text-left">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-950 flex items-center gap-2 font-display">
          <Heart className="h-6 w-6 sm:h-7 sm:w-7 text-rose-500 fill-rose-500" /> Seus Favoritos
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">
          Acessórios reservados sob o cache do navegador para facilitar seu monitoramento.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {favoriteProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
};
