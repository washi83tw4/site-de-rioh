import React from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleFavorite, isFavorite, addToCart, navigateTo } = useApp();

  const favorite = isFavorite(product.id);
  
  const formattedPrice = product.price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const formattedOriginalPrice = product.originalPrice
    ? product.originalPrice.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      })
    : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, product.colors?.[0], product.sizes?.[0]);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  // Human-readable category mapper for ultra clean look
  const categoryLabels: Record<string, string> = {
    capinhas: 'Proteção',
    peliculas: 'Vidro Hidrogel',
    carregadores: 'Energia GaN',
    fones: 'Áudio Espacial',
    smartwatches: 'Wearables',
    gadgets: 'Acessórios',
    premium: 'Obsidian Premium'
  };

  const cleanCategory = categoryLabels[product.category] || product.category;

  return (
    <motion.div 
      id={`product-card-${product.id}`}
      onClick={() => navigateTo('product-detail', product.id)}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group bg-white rounded-2xl border border-gray-100 hover:border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden cursor-pointer flex flex-col h-full relative"
    >
      {/* Favorite Heart Trigger */}
      <button
        id={`product-card-fav-${product.id}`}
        onClick={handleFavoriteClick}
        aria-label="Adicionar aos favoritos"
        className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 h-7.5 w-7.5 sm:h-9 sm:w-9 bg-white/95 hover:bg-white active:scale-90 backdrop-blur-md rounded-full flex items-center justify-center text-gray-500 hover:text-rose-600 border border-gray-100/80 shadow-sm transition-all duration-200"
      >
        <Heart 
          className={`h-3.5 sm:h-4.5 w-3.5 sm:w-4.5 transition-colors ${
            favorite ? 'fill-rose-500 text-rose-500' : 'text-gray-600'
          }`} 
        />
      </button>

      {/* Product Image Wrapper with elegant dynamic Zoom on Hover */}
      <div className="aspect-[4/3] bg-neutral-50/75 flex items-center justify-center overflow-hidden relative border-b border-gray-50">
        <img
          referrerPolicy="no-referrer"
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          loading="lazy"
        />
        
        {/* Category Tag */}
        <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[8px] sm:text-[9px] font-mono tracking-wider font-semibold uppercase bg-gray-900 text-white shadow-xs">
          {cleanCategory}
        </span>

        {/* Urgency Stock tags */}
        {product.stock === 0 ? (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center">
            <span className="px-3 py-1.5 rounded-lg text-[9px] sm:text-xs font-mono font-bold tracking-wider uppercase bg-gray-100 text-gray-400">
              Esgotado
            </span>
          </div>
        ) : product.stock < 5 ? (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[8px] sm:text-[9px] font-mono font-bold tracking-wider uppercase bg-rose-50 text-rose-600 border border-rose-100/50">
            Últimas {product.stock} un!
          </span>
        ) : null}
      </div>

      {/* Information block */}
      <div className="p-3 sm:p-5 flex flex-col flex-grow text-left">
        
        {/* Rating and review statistics */}
        <div className="flex items-center gap-0.5 sm:gap-1 mb-1.5">
          <div className="flex text-amber-400">
            <Star className="h-2.5 sm:h-3.5 w-2.5 sm:w-3.5 fill-current" />
          </div>
          <span className="text-[10px] sm:text-xs font-mono font-bold text-gray-900 leading-none">
            {product.rating}
          </span>
          <span className="text-[9px] sm:text-[10px] text-gray-400 leading-none font-mono">
            ({product.reviewsCount})
          </span>
        </div>

        {/* Product Name */}
        <h3 className="text-xs sm:text-sm font-bold text-gray-950 tracking-tight leading-tight line-clamp-1 mb-1 sm:mb-1.5 group-hover:text-gray-950 transition-colors">
          {product.name}
        </h3>

        {/* Description Snippet: Hidden on mobile to compress size and maximize vertical alignment */}
        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3 flex-grow hidden sm:block">
          {product.description}
        </p>

        {/* Price Tag & CTA button */}
        <div className="flex items-center justify-between pt-2.5 border-t border-gray-50/80 mt-auto">
          <div className="flex flex-col">
            {formattedOriginalPrice && (
              <span className="block text-[9px] sm:text-[11px] font-mono font-medium text-gray-400 line-through leading-none mb-0.5 sm:mb-1">
                {formattedOriginalPrice}
              </span>
            )}
            <span className="block text-sm sm:text-base font-sans font-extrabold text-gray-950 tracking-tight leading-none">
              {formattedPrice}
            </span>
          </div>

          <button
            id={`product-card-cart-${product.id}`}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="h-7 w-7 sm:h-9 sm:w-9 bg-gray-950 hover:bg-black text-white hover:scale-105 active:scale-95 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-40 disabled:bg-gray-100 disabled:text-gray-300 shadow-sm"
            title="Adicionar ao carrinho"
          >
            <ShoppingCart className="h-3 sm:h-4 w-3 sm:w-4" />
          </button>
        </div>

      </div>
    </motion.div>
  );
};
