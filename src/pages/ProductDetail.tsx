import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Star, Heart, ShoppingBag, Plus, Minus, Check, ArrowLeft, Send } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { 
    products, 
    selectedProductId, 
    currentProductReviews, 
    addToCart, 
    toggleFavorite, 
    isFavorite, 
    submitReview, 
    navigateTo,
    currentUser
  } = useApp();

  const product = products.find(p => p.id === selectedProductId);

  // local selected preferences
  const [selectedImageIdx, setSelectedImageIdx] = useState<number>(0);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  
  // review creation state
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');

  // Auto set initial color/size
  useEffect(() => {
    if (product) {
      setSelectedImageIdx(0);
      setQuantity(1);
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      } else {
        setSelectedColor('');
      }
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      } else {
        setSelectedSize('');
      }
    }
  }, [product, selectedProductId]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-24 text-center">
        <h3 className="text-xl font-bold text-gray-900">Acessório não localizado</h3>
        <p className="text-gray-500 mt-2 text-sm">O produto que você procura pode ter esgotado ou ter tido seu contrato atualizado.</p>
        <button
          onClick={() => navigateTo('products')}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-gray-900 text-white px-6 text-sm font-semibold transition-all"
        >
          Retornar à Loja
        </button>
      </div>
    );
  }

  const isFav = isFavorite(product.id);

  const incrementQty = () => {
    if (quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const decrementQty = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor || undefined, selectedSize || undefined);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    submitReview(reviewComment, reviewRating);
    setReviewComment('');
    setReviewRating(5);
  };

  // Find related products in same category (exluding active one)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-6 sm:py-10 font-sans">
      
      {/* Back button */}
      <button
        id="btn-back-to-catalog"
        onClick={() => navigateTo('products')}
        className="inline-flex items-center gap-2 text-xs font-mono font-bold text-gray-400 hover:text-gray-950 transition-colors uppercase tracking-wider mb-5 sm:mb-8 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" /> Retornar ao Catálogo
      </button>

      {/* Primary specs row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-12 sm:mb-20">
        
        {/* Gallerie Viewer left */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          
          {/* Main Showcase Image */}
          <div className="aspect-[4/3] rounded-2xl bg-gray-50 border border-gray-100 overflow-hidden relative shadow-sm">
            <img
              referrerPolicy="no-referrer"
              src={product.images[selectedImageIdx]}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300"
            />
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center">
                <span className="px-4 py-2 bg-gray-100 text-gray-500 rounded-xl text-xs font-mono font-bold uppercase tracking-widest">
                  Indisponível no Momento
                </span>
              </div>
            )}
          </div>

          {/* Sub Image Thumbnails Grid */}
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button
                  id={`btn-thumbnail-${idx}`}
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border transition-all cursor-pointer ${
                    selectedImageIdx === idx 
                      ? 'border-gray-950 ring-2 ring-gray-950/20' 
                      : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <img
                    referrerPolicy="no-referrer"
                    src={img}
                    alt={`${product.name} miniatura ${idx}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Configurations Right Column */}
        <div className="lg:col-span-6 flex flex-col gap-6 text-left">
          
          <div>
            {/* Category Breadcrumbs */}
            <span className="block text-[11px] font-mono font-bold tracking-wider uppercase text-gray-400 mb-2">
              AURA / {product.category}
            </span>
            
            {/* Title */}
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight leading-none mb-3">
              {product.name}
            </h1>

            {/* Ratings Header block */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex text-amber-400">
                <Star className="h-4 w-4 fill-current" />
              </div>
              <span className="text-xs font-mono font-bold text-gray-900">
                {product.rating} de 5.0
              </span>
              <a 
                href="#reviews"
                className="text-xs text-gray-400 hover:text-gray-900 hover:underline"
              >
                ({product.reviewsCount} opiniões verificadas)
              </a>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Pricing tag */}
          <div className="flex items-baseline gap-3">
            <span className="text-2xl font-sans font-bold text-gray-950">
              {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </span>
            {product.originalPrice && (
              <span className="text-sm font-mono text-gray-400 line-through">
                {product.originalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            )}
          </div>

          {/* Detailed description */}
          <p className="text-sm text-gray-600 leading-relaxed">
            {product.detailedDescription}
          </p>

          <hr className="border-gray-100" />

          {/* CUSTOM PREFERENCE INTERACTIVE SELECTORS */}
          <div className="flex flex-col gap-6">
            
            {/* Action colorpicker */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <span className="block text-xs font-mono font-bold tracking-wider text-gray-400 uppercase mb-3">
                  Cor Selecionada: <span className="text-gray-800 font-bold">{selectedColor}</span>
                </span>
                <div className="flex gap-3">
                  {product.colors.map(color => {
                    const isActive = selectedColor === color;
                    return (
                      <button
                        id={`btn-color-select-${color.replace(/\s+/g, '-').toLowerCase()}`}
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`h-9 px-4 rounded-xl text-xs font-semibold cursor-pointer border transition-all ${
                          isActive 
                            ? 'bg-gray-950 border-gray-950 text-white shadow-sm' 
                            : 'bg-white border-gray-200 text-gray-700 hover:border-gray-900'
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Custom specification sizes/models if valid */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <span className="block text-xs font-mono font-bold tracking-wider text-gray-400 uppercase mb-3">
                  Tamanho / Compatibilidade
                </span>
                <div className="flex gap-3">
                  {product.sizes.map(size => {
                    const isActive = selectedSize === size;
                    return (
                      <button
                        id={`btn-size-select-${size.replace(/\s+/g, '-').toLowerCase()}`}
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`h-9 px-4 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                          isActive
                            ? 'bg-gray-950 border-gray-950 text-white shadow-sm'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-gray-900'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Incrementor */}
            {product.stock > 0 && (
              <div className="flex flex-col gap-2.5">
                <span className="block text-xs font-mono font-bold tracking-wider text-gray-400 uppercase">
                  Quantidade
                </span>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-200 bg-gray-50 rounded-xl h-11 px-2">
                    <button
                      id="btn-qty-decrement"
                      disabled={quantity <= 1}
                      onClick={decrementQty}
                      className="p-1 text-gray-500 hover:text-gray-900 disabled:opacity-30 cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center text-xs font-mono font-bold text-gray-900">
                      {quantity}
                    </span>
                    <button
                      id="btn-qty-increment"
                      disabled={quantity >= product.stock}
                      onClick={incrementQty}
                      className="p-1 text-gray-500 hover:text-gray-900 disabled:opacity-30 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  
                  {/* Stock counter indicators */}
                  <span className="text-xs text-gray-500 font-mono">
                    ({product.stock} unidades em estoque)
                  </span>
                </div>
              </div>
            )}

          </div>

          {/* Action Checkouts buttons */}
          <div className="flex gap-4 mt-4">
            <button
              id="btn-add-to-cart-detail"
              disabled={product.stock === 0}
              onClick={handleAddToCart}
              className="flex-grow h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-gray-955 bg-gray-900 hover:bg-black text-white text-sm font-semibold tracking-wide transition-all shadow-md cursor-pointer disabled:opacity-50 disabled:bg-gray-200 disabled:text-gray-400"
            >
              <ShoppingBag className="h-4 w-4" /> Adicionar ao Carrinho
            </button>

            <button
              id="btn-toggle-fav-detail"
              onClick={() => toggleFavorite(product.id)}
              className={`h-12 w-12 rounded-xl border border-gray-200 flex items-center justify-center transition-all cursor-pointer ${
                isFav 
                  ? 'bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100/50' 
                  : 'bg-white text-gray-500 hover:text-gray-900 hover:border-gray-900'
              }`}
              title={isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            >
              <Heart className={`h-5 w-5 ${isFav ? 'fill-current' : ''}`} />
            </button>
          </div>

        </div>

      </div>

      {/* TECH SPECIFICATIONS GRID BULLETS */}
      <section className="mb-20">
        <h2 className="text-lg font-bold tracking-tight text-gray-900 mb-6 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-gray-900"></span> Especificações de Fabricação
        </h2>
        <div className="bg-gray-50/50 border border-gray-100 rounded-2xl overflow-hidden shadow-xs">
          <table className="w-full text-left border-collapse">
            <tbody>
              {Object.entries(product.specs).map(([label, value], idx) => (
                <tr 
                  key={label}
                  className={`border-b border-gray-100/70 last:border-0 ${
                    idx % 2 === 0 ? 'bg-transparent' : 'bg-gray-50/20'
                  }`}
                >
                  <td className="py-4 px-6 text-xs font-mono font-bold text-gray-400 uppercase tracking-wider w-1/3">
                    {label}
                  </td>
                  <td className="py-4 px-6 text-xs text-gray-800 font-sans font-medium">
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* USER REVIEWS & RATINGS HUB */}
      <section id="reviews" className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start scroll-mt-24">
        
        {/* Statistics rating block */}
        <div className="lg:col-span-4 bg-gray-50/50 p-6 rounded-2xl border border-gray-100 text-left">
          
          <h2 className="text-lg font-bold text-gray-900 mb-4 font-sans">Opiniões de Compradores</h2>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl font-extrabold text-gray-950 font-sans tracking-tight">
              {product.rating}
            </span>
            <div>
              <div className="flex text-amber-400 gap-0.5">
                <Star className="h-4.5 w-4.5 fill-current" />
              </div>
              <span className="text-xs text-gray-500 font-mono mt-1 block">
                Média baseada em {product.reviewsCount} envios
              </span>
            </div>
          </div>

          <hr className="border-gray-200/50 mb-6" />

          {/* Interactive submit review formulation */}
          {currentUser ? (
            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
              <span className="block text-xs font-mono font-bold tracking-wider uppercase text-gray-400">
                Envie sua Avaliação
              </span>
              
              {/* Clickable Star Picker */}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((stars) => (
                  <button
                    id={`btn-star-picker-${stars}`}
                    key={stars}
                    type="button"
                    onClick={() => setReviewRating(stars)}
                    className="p-0.5 transition-transform hover:scale-115 cursor-pointer text-amber-400"
                  >
                    <Star 
                      className={`h-6 w-6 ${
                        stars <= reviewRating ? 'fill-current' : 'text-gray-300'
                      }`} 
                    />
                  </button>
                ))}
              </div>

              <textarea
                id="textarea-review-comment"
                required
                rows={3}
                placeholder="Insira sua experiência de toque com o acessório..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full text-xs p-3 bg-white border border-gray-200 focus:border-gray-900 rounded-xl focus:outline-none placeholder:text-gray-400 transition-all"
              />

              <button
                id="btn-submit-review"
                type="submit"
                className="w-full h-10 inline-flex items-center justify-center gap-1.5 bg-gray-900 hover:bg-black text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm"
              >
                Enviar Opinião <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          ) : (
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 leading-relaxed mb-3">
                Faça login para escrever uma opinião detalhada deste acessório tecnológico.
              </p>
              <button
                id="btn-review-login"
                onClick={() => navigateTo('login')}
                className="h-8 inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-800 text-[10px] font-bold rounded-lg px-4"
              >
                Identificar-se
              </button>
            </div>
          )}

        </div>

        {/* Reviews Lists content feed */}
        <div className="lg:col-span-8 flex flex-col gap-6 text-left">
          <h3 className="text-sm font-mono font-bold tracking-wider text-gray-400 uppercase">
            Comentários Recentes ({currentProductReviews.length})
          </h3>

          {currentProductReviews.length > 0 ? (
            <div className="flex flex-col gap-6">
              {currentProductReviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-white border border-gray-150 border-gray-100 rounded-2xl shadow-xs">
                  
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      {rev.userAvatar ? (
                        <img 
                          referrerPolicy="no-referrer"
                          src={rev.userAvatar} 
                          alt={rev.userName} 
                          className="h-9 w-9 rounded-full object-cover border border-gray-200"
                        />
                      ) : (
                        <div className="h-9 w-9 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-700">
                          {rev.userName.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <span className="block text-xs font-semibold text-gray-900">{rev.userName}</span>
                        <span className="block text-[9px] font-mono text-gray-400 mt-0.5">{rev.date}</span>
                      </div>
                    </div>

                    <div className="flex text-amber-400 gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-3 w-3 ${
                            i < rev.rating ? 'fill-current' : 'text-gray-200'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-gray-650 leading-relaxed text-gray-600">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50/50 border border-dashed rounded-2xl p-6">
              <p className="text-xs text-gray-400">Nenhum comentário enviado ainda. Seja o primeiro a escrever sua experiência!</p>
            </div>
          )}
        </div>

      </section>

      {/* RELATED PRODUCTS RECOMMENDATION LIST */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-gray-100/80 pt-10 sm:pt-16">
          <div className="mb-6 sm:mb-8 text-left">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-gray-950 font-display">Acessórios Relacionados</h2>
            <p className="text-xs text-gray-450 mt-1">Combinam perfeitamente para complementar seu ecossistema</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
