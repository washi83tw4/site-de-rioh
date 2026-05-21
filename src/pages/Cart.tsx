import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Minus, Trash2, ArrowRight, Tag, Percent, ShoppingBag, Info, X } from 'lucide-react';

export const Cart: React.FC = () => {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    coupon, 
    applyCoupon, 
    removeCoupon, 
    navigateTo 
  } = useApp();

  const [couponCode, setCouponCode] = useState('');

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const success = applyCoupon(couponCode);
    if (success) {
      setCouponCode('');
    }
  };

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = subtotal > 500 || subtotal === 0 ? 0 : 25; // Grátis para compras acima de R$ 500
  const discountPercent = coupon ? coupon.discountPercent : 0;
  const discountAmount = Number((subtotal * (discountPercent / 100)).toFixed(2));
  const finalTotal = subtotal + shippingCost - discountAmount;

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-16 text-center font-sans">
        <div className="mx-auto w-16 h-16 rounded-full bg-neutral-50 flex items-center justify-center text-gray-400 mb-6 border border-gray-100 shadow-sm">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 font-display">Seu carrinho está vazio</h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-sm mx-auto leading-relaxed">
          Você ainda não adicionou nenhum item de engenharia premium ao seu carrinho de compras. Visite nosso catálogo e equipe sua mesa.
        </p>
        <button
          id="btn-cart-empty-shop"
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
      
      {/* Page header */}
      <div className="mb-6 sm:mb-8 text-left">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-950 font-display">Seu Carrinho</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Confira seus acessórios antes de avançar para a finalização segura.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: LIST OF CART ITEMS */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          
          {cart.map((item, idx) => {
            const product = item.product;
            
            return (
              <div 
                id={`cart-item-${product.id}`}
                key={`${product.id}-${item.selectedColor}-${item.selectedSize}`} 
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-5 bg-white border border-gray-100 rounded-2xl shadow-xs text-left"
              >
                {/* Product spec block info */}
                <div className="flex items-center gap-4 flex-grow sm:max-w-md">
                  <div className="h-20 w-20 rounded-xl overflow-hidden bg-gray-55/40 border border-gray-100 flex-shrink-0">
                    <img 
                      referrerPolicy="no-referrer"
                      src={product.images[0]} 
                      alt={product.name} 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  
                  <div>
                    <span className="text-[10px] font-mono tracking-wider font-bold text-gray-400 uppercase block">
                      {product.category}
                    </span>
                    <button 
                      onClick={() => navigateTo('product-detail', product.id)}
                      className="text-sm font-bold text-gray-900 leading-tight hover:underline text-left mt-0.5 block truncate"
                    >
                      {product.name}
                    </button>
                    
                    {/* Color and size settings indicators inside cart */}
                    {(item.selectedColor || item.selectedSize) && (
                      <div className="flex flex-wrap gap-2 mt-1.5">
                        {item.selectedColor && (
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-gray-100 text-gray-650 rounded-md border border-gray-150">
                            COR: {item.selectedColor}
                          </span>
                        )}
                        {item.selectedSize && (
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-gray-100 text-gray-650 rounded-md border border-gray-150">
                            TAM: {item.selectedSize}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Sub row of Quantity counters & Pricing */}
                <div className="flex items-center justify-between sm:justify-end gap-8 border-t border-gray-50 sm:border-0 pt-4 sm:pt-0">
                  
                  {/* Quantity incrementor */}
                  <div className="flex items-center border border-gray-200 bg-gray-50 rounded-lg h-9 px-1">
                    <button
                      id={`btn-cart-decrement-${product.id}`}
                      onClick={() => updateCartQuantity(product.id, item.quantity - 1)}
                      className="p-1 text-gray-500 hover:text-gray-900 cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-10 text-center text-xs font-mono font-bold text-gray-900">
                      {item.quantity}
                    </span>
                    <button
                      id={`btn-cart-increment-${product.id}`}
                      onClick={() => updateCartQuantity(product.id, item.quantity + 1)}
                      className="p-1 text-gray-500 hover:text-gray-900 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Pricing and Action item delete */}
                  <div className="flex items-center gap-6 min-w-32 justify-end">
                    <div className="text-right">
                      <span className="block text-sm font-bold text-gray-950 font-sans">
                        {(product.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                      {item.quantity > 1 && (
                        <span className="text-[10px] font-mono text-gray-400 mt-0.5 block">
                          ({product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} un)
                        </span>
                      )}
                    </div>

                    <button
                      id={`btn-cart-remove-${product.id}`}
                      onClick={() => removeFromCart(product.id)}
                      className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                      title="Excluir item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}

          {/* Interactive Coupon and Shipping info boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            
            {/* Promo Codes */}
            <div className="p-6 bg-gray-50/50 border border-gray-100 rounded-2xl text-left">
              <span className="block text-xs font-mono font-bold tracking-wider text-gray-400 uppercase mb-3 flex items-center gap-1">
                <Tag className="h-3.5 w-3.5 text-gray-900" /> Cupom de Desconto
              </span>
              
              {coupon ? (
                <div className="flex items-center justify-between p-3 bg-white border border-gray-150 rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded bg-green-50 text-green-600 flex items-center justify-center">
                      <Percent className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-gray-900">{coupon.code}</span>
                      <span className="block text-[10px] text-gray-500">{coupon.discountPercent}% OFF adicionado</span>
                    </div>
                  </div>
                  <button 
                    id="btn-remove-coupon"
                    onClick={removeCoupon}
                    className="p-1 hover:bg-gray-150 p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form id="form-apply-coupon" onSubmit={handleCouponSubmit} className="flex gap-2">
                  <input
                    id="input-cart-coupon"
                    type="text"
                    placeholder="Ex: AURA10"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-grow h-10 px-3 bg-white border border-gray-200 uppercase rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  />
                  <button
                    id="btn-submit-coupon"
                    type="submit"
                    className="h-10 px-4 bg-gray-900 text-white hover:bg-black font-semibold text-xs rounded-xl tracking-wide transition-colors"
                  >
                    Aplicar
                  </button>
                </form>
              )}
              <span className="text-[10px] text-gray-400 mt-2 block font-sans">
                Novos clientes resgatam 10% OFF usando o cupom <span className="font-bold underline text-gray-600 font-mono">AURA10</span>
              </span>
            </div>

            {/* Quick delivery notice */}
            <div className="p-6 bg-gray-50/50 border border-gray-100 rounded-2xl flex flex-col justify-between text-left">
              <div>
                <span className="block text-xs font-mono font-bold tracking-wider text-gray-400 uppercase mb-2 flex items-center gap-1">
                  <Info className="h-3.5 w-3.5 text-gray-900" /> Política de Envio
                </span>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Oferecemos **Logística Inteligente Express** com rastreio em tempo real. Frete gratuito integrado para todos os pedidos com subtotal que ultrapasse R$ 500,00.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-[11px] font-mono border border-gray-200 bg-white rounded-md px-2 py-0.5 text-gray-500">
                  {subtotal > 500 ? 'FRETE GRÁTIS ATIVO!' : `Faltam R$ ${(500 - subtotal).toFixed(2)} para frete grátis`}
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: REASSURANCE PRICE BREAKDOWN */}
        <div className="lg:col-span-4 bg-gray-50 hover:bg-gray-50/70 py-6 px-6 sm:px-8 rounded-2xl border border-gray-150 border-gray-100 sticky top-28 text-left">
          
          <h3 className="text-base font-bold text-gray-950 font-sans mb-6">Resumo da Compra</h3>
          
          <div className="flex flex-col gap-4">
            
            {/* Subtotal */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="font-medium">Subtotal de produtos</span>
              <span className="font-mono font-bold text-gray-900">
                {subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>

            {/* Premium Delivery */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="font-medium">Entrega Expressa</span>
              <span className="font-mono font-bold text-gray-900">
                {shippingCost === 0 ? 'Grátis' : shippingCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>

            {/* Coupons Discounts */}
            {coupon && (
              <div className="flex items-center justify-between text-xs text-green-600">
                <span className="font-semibold flex items-center gap-1">
                  <Percent className="h-3.5 w-3.5" /> Cupom {coupon.code} ({coupon.discountPercent}%)
                </span>
                <span className="font-mono font-bold">
                  -{discountAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
            )}

            <hr className="border-gray-200my-2 border-gray-200" />

            {/* Total Balance */}
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-bold text-gray-900 font-sans">Valor Líquido</span>
              <span className="text-xl font-bold font-sans text-gray-950">
                {finalTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>

          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              id="btn-advance-checkout"
              onClick={() => navigateTo('checkout')}
              className="w-full h-12 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-955 bg-gray-900 hover:bg-black text-white text-sm font-semibold tracking-wide transition-all shadow-md cursor-pointer"
            >
              Prosseguir ao Fechamento <ArrowRight className="h-4 w-4" />
            </button>
            <button
              id="btn-cart-continue-shopping"
              onClick={() => navigateTo('products')}
              className="w-full h-11 inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 hover:text-black hover:border-gray-950 text-xs font-semibold tracking-wide transition-all cursor-pointer"
            >
              Continuar Comprando
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
