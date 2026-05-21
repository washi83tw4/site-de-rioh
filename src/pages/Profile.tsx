import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Order, ShippingAddress } from '../types';
import { User, MapPin, Package, Clock, ShieldCheck, ChevronDown, ChevronUp, Receipt, Compass } from 'lucide-react';
import { ProfileAvatar } from '../components/ProfileAvatar';

export const Profile: React.FC = () => {
  const { 
    currentUser, 
    orders, 
    updateProfileAddress, 
    navigateTo, 
    showToast 
  } = useApp();

  // If not logged in, prompt and redirect
  if (!currentUser) {
    return (
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-24 text-center font-sans">
        <h3 className="text-xl font-bold text-gray-900">Perímetro Restrito</h3>
        <p className="text-gray-500 mt-2 text-sm">É necessário estar identificado no sistema para inspecionar seus pedidos e dados corporativos.</p>
        <button
          onClick={() => navigateTo('login')}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-gray-900 text-white px-6 text-sm font-semibold transition-all cursor-pointer"
        >
          Ir ao Portal de Acesso
        </button>
      </div>
    );
  }

  // Address editing states
  const [editingAddress, setEditingAddress] = useState(false);
  const [zipCode, setZipCode] = useState(currentUser.address?.zipCode || '');
  const [street, setStreet] = useState(currentUser.address?.street || '');
  const [number, setNumber] = useState(currentUser.address?.number || '');
  const [complement, setComplement] = useState(currentUser.address?.complement || '');
  const [neighborhood, setNeighborhood] = useState(currentUser.address?.neighborhood || '');
  const [city, setCity] = useState(currentUser.address?.city || '');
  const [state, setState] = useState(currentUser.address?.state || '');

  // Expanded orders control panel
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const toggleOrderExpand = (id: string) => {
    setExpandedOrderId(prev => (prev === id ? null : id));
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!street || !number || !neighborhood || !city || !state || !zipCode) {
      showToast('Por favor, preencha todos os campos obrigatórios', 'error');
      return;
    }
    
    const newAddress: ShippingAddress = {
      street,
      number,
      complement,
      neighborhood,
      city,
      state,
      zipCode
    };

    updateProfileAddress(newAddress);
    setEditingAddress(false);
  };

  // Convert status label to beautiful PT tags
  const getStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return { text: 'Aguardando Despacho', styles: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'shipped':
        return { text: 'Em Trânsito / Enviado', styles: 'bg-violet-50 text-violet-700 border-violet-200' };
      case 'delivered':
        return { text: 'Entregue com Sucesso', styles: 'bg-green-50 text-green-700 border-green-200' };
      case 'cancelled':
        return { text: 'Cancelado', styles: 'bg-rose-50 text-rose-700 border-rose-200' };
    }
  };

  const getPaymentLabel = (method: Order['paymentMethod']) => {
    switch (method) {
      case 'credit_card': return 'Cartão de Crédito';
      case 'pix': return 'Pix Dinâmico';
      case 'boleto': return 'Boleto Bancário';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 sm:px-8 py-10 font-sans">
      
      {/* Welcome metadata board */}
      <div className="p-8 bg-gray-50 border border-gray-100 rounded-3xl mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-radial-[circle_400px_at_100%_120px] from-gray-200/50 to-transparent"></div>
        
        <div className="flex items-center gap-4 relative z-10">
          <ProfileAvatar className="h-16 w-16 text-2xl" name={currentUser.name} avatarUrl={currentUser.avatarUrl} />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight leading-none">{currentUser.name}</h1>
            <p className="text-xs text-gray-500 mt-1.5 font-mono">
              Registrado desde {currentUser.createdAt || '2026-05-10'} / Usuário ID: {currentUser.id}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10 font-mono text-[11px] font-semibold">
          {currentUser.isAdmin ? (
            <span className="px-3 py-1 bg-violet-100 border border-violet-200 text-violet-700 rounded-full flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" /> Administrador Global
            </span>
          ) : (
            <span className="px-3 py-1 bg-gray-900 border border-gray-900 text-white rounded-full">
              Cliente Homologado
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: SHIPMENT ADRESS EDITOR / ACTIONS */}
        <div className="lg:col-span-4 bg-white border border-gray-100 rounded-2xl shadow-xs p-6 text-left flex flex-col gap-6">
          <div>
            <h2 className="text-sm font-mono font-bold tracking-wider text-gray-400 uppercase mb-3 flex items-center gap-1">
              <MapPin className="h-4 w-4 text-gray-900" /> Endereço de Despacho
            </h2>

            {currentUser.address && !editingAddress ? (
              /* Display Active Coordinates */
              <div className="bg-gray-50/50 p-4 border border-gray-100 rounded-xl flex flex-col gap-2">
                <span className="text-xs font-bold text-gray-900">
                  {currentUser.address.street}, {currentUser.address.number}
                </span>
                {currentUser.address.complement && (
                  <span className="text-xs text-gray-550 leading-none">Complemento: {currentUser.address.complement}</span>
                )}
                <span className="text-xs text-gray-500 font-medium">Bairro: {currentUser.address.neighborhood}</span>
                <span className="text-xs text-gray-800 font-semibold">{currentUser.address.city} - {currentUser.address.state}</span>
                <span className="text-xs text-gray-400 font-mono mt-2">Dureza CEP: {currentUser.address.zipCode}</span>
                
                <button
                  id="btn-edit-profile-address"
                  onClick={() => setEditingAddress(true)}
                  className="mt-4 w-full h-9 bg-white border border-gray-200 hover:border-gray-950 text-gray-800 text-xs font-semibold rounded-lg tracking-wide transition-colors cursor-pointer"
                >
                  Alterar Coordenadas
                </button>
              </div>
            ) : (
              /* Interactive Form edits */
              <form onSubmit={handleSaveAddress} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 mb-1">CEP</label>
                    <input
                      id="profile-address-zip"
                      type="text"
                      required
                      placeholder="00000000"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 mb-1">Número</label>
                    <input
                      id="profile-address-number"
                      type="text"
                      required
                      placeholder="Número"
                      value={number}
                      onChange={(e) => setNumber(e.target.value)}
                      className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-600 mb-1">Rua / Av</label>
                  <input
                    id="profile-address-street"
                    type="text"
                    required
                    placeholder="Logradouro"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-600 mb-1">Complemento</label>
                  <input
                    id="profile-address-complement"
                    type="text"
                    placeholder="Opcional"
                    value={complement}
                    onChange={(e) => setComplement(e.target.value)}
                    className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-600 mb-1">Bairro</label>
                  <input
                    id="profile-address-neighborhood"
                    type="text"
                    required
                    placeholder="Bairro"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-gray-600 mb-1">Cidade</label>
                    <input
                      id="profile-address-city"
                      type="text"
                      required
                      placeholder="Cidade"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 mb-1">UF</label>
                    <input
                      id="profile-address-state"
                      type="text"
                      required
                      maxLength={2}
                      placeholder="SP"
                      value={state}
                      onChange={(e) => setState(e.target.value.toUpperCase())}
                      className="w-full h-9 px-2 bg-gray-50 border border-gray-200 rounded-lg text-xs uppercase font-mono text-center"
                    />
                  </div>
                </div>

                <div className="flex gap-2.5 mt-2">
                  <button
                    id="btn-profile-address-cancel"
                    type="button"
                    onClick={() => setEditingAddress(false)}
                    className="w-1/2 h-9 border border-gray-200 text-gray-500 text-xs rounded-lg font-medium hover:bg-gray-50 cursor-pointer"
                  >
                    Descartar
                  </button>
                  <button
                    id="btn-profile-address-save"
                    type="submit"
                    className="w-1/2 h-9 bg-gray-900 hover:bg-black text-white text-xs rounded-lg font-semibold cursor-pointer"
                  >
                    Salvar
                  </button>
                </div>
              </form>
            )}
          </div>

          <hr className="border-gray-100" />

          {/* Quick links to actions */}
          <div>
            <h3 className="text-xs font-mono font-bold tracking-wider text-gray-400 uppercase mb-3">Atalhos do Painel</h3>
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => navigateTo('products')}
                className="w-full py-2.5 text-xs text-left font-sans font-semibold text-gray-700 hover:text-gray-950 flex items-center gap-2 border-b border-gray-50 last:border-0"
              >
                <Compass className="h-4 w-4 text-gray-400" /> Navegar na Loja
              </button>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: ORDERS ACCUMULATOR LIST */}
        <div className="lg:col-span-8 flex flex-col gap-6 text-left">
          
          <h2 className="text-sm font-mono font-bold tracking-wider text-gray-400 uppercase mb-2 flex items-center gap-1.5">
            <Package className="h-4 w-4 text-gray-900" /> Histórico de Pedidos Realizados ({orders.length})
          </h2>

          {orders.length > 0 ? (
            <div className="flex flex-col gap-4">
              {orders.map((order) => {
                const isExpanded = expandedOrderId === order.id;
                const statusInfo = getStatusLabel(order.status);
                
                return (
                  <div 
                    id={`profile-order-panel-${order.id}`}
                    key={order.id} 
                    className="border border-gray-200 bg-white rounded-2xl overflow-hidden shadow-xs transition-shadow hover:shadow-md"
                  >
                    {/* Header line on click */}
                    <div 
                      onClick={() => toggleOrderExpand(order.id)}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-gray-50/50"
                    >
                      <div className="flex flex-col gap-1 text-left sm:max-w-xs">
                        <span className="font-mono text-xs font-bold text-gray-900 flex items-center gap-1">
                          Pedido: {order.id}
                        </span>
                        <span className="text-[10px] text-gray-450 text-gray-400 mt-0.5">
                          Efetivado em: {order.date}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {/* Status tag */}
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase border ${statusInfo.styles}`}>
                          {statusInfo.text}
                        </span>

                        {/* Price Paid */}
                        <span className="text-sm font-mono font-bold text-gray-900">
                          {order.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>

                        {/* Toggle expand vectors */}
                        <div className="text-gray-400">
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </div>
                      </div>
                    </div>

                    {/* EXPANDED INNER BREAKDOWNS OF ACTIVE TRANSACTION */}
                    {isExpanded && (
                      <div className="p-6 bg-gray-50/50 border-t border-gray-150 border-gray-100 flex flex-col gap-6 animate-in slide-in-from-top-2 duration-150">
                        
                        {/* Selected products listing within order */}
                        <div>
                          <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest mb-3">
                            Produtos Incluídos
                          </span>
                          <div className="flex flex-col gap-3">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between items-center text-xs pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                                <div className="text-left">
                                  <span className="font-semibold text-gray-900">{item.product.name}</span>
                                  <span className="block text-[10px] font-mono text-gray-400 mt-1">
                                    Qtd: {item.quantity} {item.selectedColor ? `/ ${item.selectedColor}` : ''}
                                  </span>
                                </div>
                                <span className="font-mono font-bold text-gray-900">
                                  {(item.product.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Summary details addresses, bills, status logs */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-gray-500 leading-relaxed">
                          
                          <div>
                            <span className="block font-mono font-bold uppercase tracking-wider text-gray-400 mb-2">Destinatário & Endereço</span>
                            <span className="block font-bold text-gray-800">{order.userName}</span>
                            <span className="block">{order.address.street}, n° {order.address.number}</span>
                            {order.address.complement && <span className="block">Complemento: {order.address.complement}</span>}
                            <span className="block">Bairro: {order.address.neighborhood} / CEP: {order.address.zipCode}</span>
                            <span className="block font-semibold text-gray-700">{order.address.city} - {order.address.state}</span>
                          </div>

                          <div className="sm:text-right">
                            <span className="block font-mono font-bold uppercase tracking-wider text-gray-400 mb-2">Dados Fiscais</span>
                            <span className="block">Forma de Liquidação: <span className="font-semibold text-gray-800">{getPaymentLabel(order.paymentMethod)}</span></span>
                            <span className="block">Subtotal de itens: {order.subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                            <span className="block">Entrega Expressa: {order.shippingCost === 0 ? 'Grátis' : order.shippingCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                            {order.discount > 0 && <span className="block text-green-600">Cupom de Desconto: -{order.discount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>}
                            <span className="block text-[10px] font-mono mt-1 w-max sm:ml-auto border border-gray-200 bg-white px-2 py-0.5 rounded text-gray-400 uppercase tracking-widest leading-none">
                              Nota Fiscal: {order.invoiceNumber || 'Emitindo...'}
                            </span>
                          </div>

                        </div>

                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50/50 border border-dashed rounded-3xl p-6">
              <span className="block font-mono text-xs text-gray-400 uppercase mb-2">Zero pedidos no registro</span>
              <p className="text-sm text-gray-500 max-w-xs mx-auto mb-6 leading-relaxed">
                Você ainda não realizou transações sob sua conta. Seus pedidos confirmados aparecerão estruturados aqui para rastreamento de entregas.
              </p>
              <button
                onClick={() => navigateTo('products')}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-gray-900 text-white px-6 text-xs font-semibold tracking-wide transition-all"
              >
                Fazer meu primeiro pedido
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
