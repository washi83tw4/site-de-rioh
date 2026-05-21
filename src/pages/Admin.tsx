import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, Category, Order } from '../types';
import { ShieldCheck, TrendingUp, DollarSign, PackageOpen, LayoutGrid, Trash2, Edit2, Plus, X, Eye, ToggleLeft, RefreshCcw } from 'lucide-react';

export const Admin: React.FC = () => {
  const { 
    currentUser, 
    products, 
    orders, 
    adminAddProduct, 
    adminUpdateProduct, 
    adminDeleteProduct, 
    adminUpdateOrderStatus, 
    navigateTo, 
    showToast 
  } = useApp();

  // Route auth guard
  if (!currentUser?.isAdmin) {
    return (
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-24 text-center font-sans">
        <h3 className="text-xl font-bold text-gray-900">Perímetro Altamente Restrito</h3>
        <p className="text-gray-500 mt-2 text-sm">Apenas credenciais de nível Administrador AURA possuem permissão de acesso a este terminal.</p>
        <button
          onClick={() => navigateTo('home')}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-gray-950 text-white px-6 text-sm font-semibold transition-all cursor-pointer"
        >
          Retornar à Home
        </button>
      </div>
    );
  }

  // Active subtab inside Admin: 'metrics' | 'products' | 'orders'
  const [activeTab, setActiveTab] = useState<'metrics' | 'products' | 'orders'>('metrics');

  // Create/Edit product state panel
  const [syncProductForm, setSyncProductForm] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form input states
  const [formId, setFormId] = useState('');
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formDetailedDescription, setFormDetailedDescription] = useState('');
  const [formPrice, setFormPrice] = useState('299');
  const [formStock, setFormStock] = useState('10');
  const [formCategory, setFormCategory] = useState<Category>('premium');
  const [formImage, setFormImage] = useState('https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80');

  // Calculations for KPI boards
  const computedStats = React.useMemo(() => {
    // sum of uncancelled billing totals
    const validOrders = orders.filter(o => o.status !== 'cancelled');
    const revenue = validOrders.reduce((acc, curr) => acc + curr.total, 0);
    const avgTicket = validOrders.length > 0 ? (revenue / validOrders.length) : 0;
    const itemsSold = validOrders.reduce((acc, curr) => {
      return acc + curr.items.reduce((sum, item) => sum + item.quantity, 0);
    }, 0);

    return {
      revenue,
      orderCount: orders.length,
      avgTicket,
      itemsSold
    };
  }, [orders]);

  const handleOpenAddForm = () => {
    setEditingProduct(null);
    setFormId(`prod_${Date.now()}`);
    setFormName('');
    setFormDescription('');
    setFormDetailedDescription('');
    setFormPrice('199');
    setFormStock('15');
    setFormCategory('premium');
    setFormImage('https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80');
    setSyncProductForm(true);
  };

  const handleOpenEditForm = (p: Product) => {
    setEditingProduct(p);
    setFormId(p.id);
    setFormName(p.name);
    setFormDescription(p.description);
    setFormDetailedDescription(p.detailedDescription);
    setFormPrice(p.price.toString());
    setFormStock(p.stock.toString());
    setFormCategory(p.category);
    setFormImage(p.images[0]);
    setSyncProductForm(true);
  };

  const handleSaveProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formDescription || !formDetailedDescription) {
      showToast('Por favor, preencha todos os campos do formulário', 'error');
      return;
    }

    const priceNum = Number(formPrice);
    const stockNum = Number(formStock);

    if (isNaN(priceNum) || priceNum <= 0) {
      showToast('Preço do acessório deve ser maior que zero', 'error');
      return;
    }

    const productPayload: Product = {
      id: formId,
      name: formName,
      description: formDescription,
      detailedDescription: formDetailedDescription,
      price: priceNum,
      category: formCategory,
      images: [formImage],
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviewsCount: editingProduct ? editingProduct.reviewsCount : 0,
      featured: editingProduct ? editingProduct.featured : false,
      stock: stockNum,
      specs: editingProduct ? editingProduct.specs : {
        'Origem': 'Fabricação Sob Medida',
        'Garantia': '12 meses oficiais'
      }
    };

    if (editingProduct) {
      adminUpdateProduct(productPayload);
    } else {
      adminAddProduct(productPayload);
    }

    setSyncProductForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 sm:px-8 py-10 font-sans">
      
      {/* Title header for Admins */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 text-left">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-950 flex items-center gap-2">
            <ShieldCheck className="h-8 w-8 text-violet-600" /> Terminal de Administração
          </h1>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">
            Painel Geral / Controle de Lojas
          </p>
        </div>

        {/* Shortcuts Tabs select */}
        <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-250 border-gray-200">
          <button
            id="tab-admin-metrics"
            onClick={() => { setActiveTab('metrics'); setSyncProductForm(false); }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'metrics' ? 'bg-white shadow-xs text-gray-900' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Faturamento
          </button>
          
          <button
            id="tab-admin-products"
            onClick={() => { setActiveTab('products'); setSyncProductForm(false); }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'products' ? 'bg-white shadow-xs text-gray-900' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Produtos
          </button>

          <button
            id="tab-admin-orders"
            onClick={() => { setActiveTab('orders'); setSyncProductForm(false); }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'orders' ? 'bg-white shadow-xs text-gray-900' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Pedidos
          </button>
        </div>
      </div>

      {/* RENDER TAB 1: FINANCIAL METRICS & SYSTEM INCOMES */}
      {activeTab === 'metrics' && (
        <div className="flex flex-col gap-8 animate-in fade-in duration-200 text-left">
          
          {/* KPI Dashboard blocks row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 bg-white border border-gray-150 rounded-2xl shadow-xs">
              <span className="text-[10px] font-mono font-bold uppercase text-gray-400 tracking-wider mb-2 block flex items-center gap-1">
                <DollarSign className="h-4 w-4 text-violet-500" /> Faturamento Real
              </span>
              <h3 className="text-2xl font-bold font-sans text-gray-900">
                {computedStats.revenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </h3>
              <span className="text-[10px] text-green-600 font-mono mt-1 block">
                ✦ 100% de transações simuladas líquidas
              </span>
            </div>

            <div className="p-6 bg-white border border-gray-150 rounded-2xl shadow-xs">
              <span className="text-[10px] font-mono font-bold uppercase text-gray-400 tracking-wider mb-2 block flex items-center gap-1">
                <PackageOpen className="h-4 w-4 text-amber-500" /> Fluxo de Ordens
              </span>
              <h3 className="text-2xl font-bold font-sans text-gray-900">
                {computedStats.orderCount} Pedidos
              </h3>
              <p className="text-[10px] text-gray-400 font-mono mt-1 leading-none">
                Volume de carrinho fechados no gateway
              </p>
            </div>

            <div className="p-6 bg-white border border-gray-150 rounded-2xl shadow-xs">
              <span className="text-[10px] font-mono font-bold uppercase text-gray-400 tracking-wider mb-2 block flex items-center gap-1">
                <TrendingUp className="h-4 w-4 text-emerald-500" /> Ticket Médio
              </span>
              <h3 className="text-2xl font-bold font-sans text-gray-900">
                {computedStats.avgTicket.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </h3>
              <p className="text-[10px] text-gray-400 font-mono mt-1 leading-none">
                Gasto por transação ativa unificada
              </p>
            </div>

            <div className="p-6 bg-white border border-gray-150 rounded-2xl shadow-xs">
              <span className="text-[10px] font-mono font-bold uppercase text-gray-400 tracking-wider mb-2 block flex items-center gap-1">
                <LayoutGrid className="h-4 w-4 text-blue-500" /> Itens no Catálogo
              </span>
              <h3 className="text-2xl font-bold font-sans text-gray-900">
                {products.length} Acessórios
              </h3>
              <p className="text-[10px] text-gray-400 font-mono mt-1 leading-none">
                Modelos de aramida/alumínio online
              </p>
            </div>

          </div>

          {/* Quick audit helper */}
          <div className="p-6 bg-gray-50 border border-gray-150 border-gray-100 rounded-2xl">
            <span className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-2">
              Auditoria de Dados Homologados
            </span>
            <p className="text-xs text-gray-500 leading-relaxed">
              O faturamento inclui todas as ordens de pagamento fechadas via Pix, Cartões ou Boleto Bancário. Dados operados localmente pelo emulador de transações de rede. Nenhuma cobrança financeira real será exercida.
            </p>
          </div>

        </div>
      )}

      {/* RENDER TAB 2: PRODUCTS MASTER CRUD OPERATIONS */}
      {activeTab === 'products' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          
          <div className="flex items-center justify-between gap-4 text-left">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Gerenciador de Acessórios</h2>
              <p className="text-xs text-gray-500 mt-0.5">Adicione, edite preços ou remova fones e capinhas de carbono do catálogo.</p>
            </div>
            
            {!syncProductForm && (
              <button
                id="btn-admin-add-product"
                onClick={handleOpenAddForm}
                className="h-10 inline-flex items-center justify-center gap-1.5 bg-gray-955 bg-gray-900 hover:bg-black text-white text-xs font-semibold rounded-xl px-5 transition-all cursor-pointer shadow-sm"
              >
                <Plus className="h-4 w-4" /> Cadastrar Novo Item
              </button>
            )}
          </div>

          {/* PRODUCT FORM INTERFACE (Insert or Update edits) */}
          {syncProductForm && (
            <form onSubmit={handleSaveProductSubmit} className="p-6 bg-gray-50 rounded-2xl border border-gray-100/80 text-left animate-in slide-in-from-top-2 duration-150 flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-1">
                <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest leading-none">
                  {editingProduct ? 'EDITAR ACESSÓRIO CADASTADO' : 'CADASTRAR NOVO PRODUTO NO BANCO'}
                </span>
                
                <button
                  type="button"
                  onClick={() => setSyncProductForm(false)}
                  className="p-1 hover:bg-gray-200 rounded-lg text-gray-400 hover:text-gray-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                
                <div className="md:col-span-4">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Nome do Produto</label>
                  <input
                    id="form-p-name"
                    required
                    type="text"
                    placeholder="Ex: Capa de Fibra de Carbono Premium v3"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Categoria</label>
                  <select
                    id="form-p-category"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as Category)}
                    className="w-full h-10 px-2 bg-white border border-gray-200 rounded-xl text-xs text-gray-800 font-semibold focus:outline-none"
                  >
                    <option value="capinhas">Capinhas</option>
                    <option value="peliculas">Películas</option>
                    <option value="carregadores">Carregadores</option>
                    <option value="fones">Fones & Áudio</option>
                    <option value="smartwatches">Smartwatches</option>
                    <option value="gadgets">Gadgets</option>
                    <option value="premium">Variantes Premium</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Preço de Tabela (R$)</label>
                  <input
                    id="form-p-price"
                    required
                    type="number"
                    placeholder="Ex: 349.00"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none font-mono"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Unidades em Estoque</label>
                  <input
                    id="form-p-stock"
                    required
                    type="number"
                    placeholder="Ex: 20"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none font-mono"
                  />
                </div>

                <div className="md:col-span-6">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Resumo Rápido / Chamada</label>
                  <input
                    id="form-p-description"
                    required
                    type="text"
                    placeholder="Slick case de aramida com MagSafe reforçado..."
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                  />
                </div>

                <div className="md:col-span-6">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Descrição Longa Detalhada</label>
                  <textarea
                    id="form-p-detailedDescription"
                    required
                    rows={3}
                    placeholder="Descreva as ligas, materiais e proteções térmicas..."
                    value={formDetailedDescription}
                    onChange={(e) => setFormDetailedDescription(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                  />
                </div>

                <div className="md:col-span-6">
                  <label className="block text-xs font-bold text-gray-700 mb-1">URL Imagem Catálogo</label>
                  <input
                    id="form-p-image"
                    required
                    type="text"
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none font-mono"
                  />
                </div>

              </div>

              <div className="flex gap-3 justify-end mt-2">
                <button
                  id="form-p-cancel"
                  type="button"
                  onClick={() => setSyncProductForm(false)}
                  className="px-5 h-10 rounded-xl border border-gray-200 hover:bg-gray-100 text-xs font-semibold text-gray-600 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  id="form-p-submit"
                  type="submit"
                  className="px-6 h-10 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-semibold cursor-pointer"
                >
                  Confirmar Cadastro
                </button>
              </div>

            </form>
          )}

          {/* Catalog Listing Table list view */}
          <div className="bg-white border rounded-2xl border-gray-100 overflow-hidden shadow-xs text-left">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 font-mono font-bold uppercase tracking-wider">
                    <th className="py-4 px-6 w-1/12">ID</th>
                    <th className="py-4 px-6 w-5/12">Nome do Acessório</th>
                    <th className="py-4 px-6 w-2/12">Categoria</th>
                    <th className="py-4 px-6 w-2/12">Preço Unitário</th>
                    <th className="py-4 px-6 w-1/12 text-center">Estoque</th>
                    <th className="py-4 px-6 w-1/12 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/20 last:border-0 font-medium">
                      <td className="py-4 px-6 font-mono text-gray-400">{p.id}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img referrerPolicy="no-referrer" src={p.images[0]} alt="" className="h-8 w-8 rounded-md bg-gray-100 object-cover flex-shrink-0" />
                          <span className="font-bold text-gray-900 truncate max-w-64">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-550 italic">{p.category}</td>
                      <td className="py-4 px-6 font-mono font-bold text-gray-900">
                        {p.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </td>
                      <td className="py-4 px-6 text-center font-mono">
                        {p.stock === 0 ? (
                          <span className="text-rose-600 font-bold">0 (Esgotado)</span>
                        ) : p.stock}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex justify-end gap-2.5">
                          <button
                            id={`btn-admin-edit-${p.id}`}
                            onClick={() => handleOpenEditForm(p)}
                            className="p-1.5 border border-gray-100 hover:border-gray-900 bg-white hover:bg-gray-50 rounded-lg text-gray-650 cursor-pointer"
                            title="Editar especificações"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            id={`btn-admin-del-${p.id}`}
                            onClick={() => adminDeleteProduct(p.id)}
                            className="p-1.5 border border-rose-100 hover:border-rose-450 hover:bg-rose-50 text-rose-500 hover:text-rose-700 rounded-lg cursor-pointer"
                            title="Remover do banco"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* RENDER TAB 3: CUSTOMER ORDERS PROCESSING FEED */}
      {activeTab === 'orders' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          
          <div className="text-left">
            <h2 className="text-lg font-bold text-gray-900">Pipeline de Produção e Logística</h2>
            <p className="text-xs text-gray-500 mt-0.5">Gerencie os estágios de despacho de compras efetuadas por clientes.</p>
          </div>

          {orders.length > 0 ? (
            <div className="flex flex-col gap-4 text-left">
              {orders.map((order) => {
                
                return (
                  <div key={order.id} className="p-6 bg-white border border-gray-150 border-gray-100 rounded-2xl shadow-xs">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 border-b border-gray-50 pb-4">
                      
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-extrabold text-gray-950">Ordem #{order.id}</span>
                          <span className="text-[10px] bg-gray-100 text-gray-500 font-mono px-1.5 py-0.5 rounded">
                            NFe: {order.invoiceNumber}
                          </span>
                        </div>
                        <span className="text-[11px] text-gray-400 mt-1 block leading-none">
                          Comprado por **{order.userName}** ({order.userEmail}) em {order.date}
                        </span>
                      </div>

                      {/* Status select changer */}
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-500 font-medium">Status Logístico:</span>
                        <select
                          id={`select-status-${order.id}`}
                          value={order.status}
                          onChange={(e) => adminUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                          className="h-9 px-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-850 focus:outline-none cursor-pointer"
                        >
                          <option value="pending">Aguardando Despacho</option>
                          <option value="shipped">Em Trânsito (Enviado)</option>
                          <option value="delivered">Entregue com Sucesso</option>
                          <option value="cancelled">Cancelado</option>
                        </select>
                      </div>

                    </div>

                    {/* Short recap summaries of items and values */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 leading-relaxed text-xs">
                      
                      <div className="md:col-span-6 border-r border-gray-50 pr-4">
                        <span className="block font-mono text-[9px] font-bold tracking-widest text-gray-400 uppercase mb-2">Composição de Compra</span>
                        <ul className="flex flex-col gap-1.5 font-medium">
                          {order.items.map((item, id) => (
                            <li key={id} className="flex justify-between">
                              <span className="text-gray-705 truncate max-w-64">{item.product.name} (x{item.quantity})</span>
                              <span className="font-mono text-gray-500">{(item.product.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="md:col-span-3 border-r border-gray-50 pr-4">
                        <span className="block font-mono text-[9px] font-bold tracking-widest text-gray-400 uppercase mb-2">Endereço do Destinatário</span>
                        <span className="block text-gray-800 font-bold">{order.address.street}, {order.address.number}</span>
                        <span className="block text-gray-500">{order.address.neighborhood} / {order.address.zipCode}</span>
                        <span className="block text-gray-750 font-semibold mt-0.5">{order.address.city} - {order.address.state}</span>
                      </div>

                      <div className="md:col-span-3 text-right">
                        <span className="block font-mono text-[9px] font-bold tracking-widest text-gray-400 uppercase mb-1">Montante Devido</span>
                        <span className="block text-lg font-bold font-sans text-gray-950">
                          {order.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                        <span className="block text-[10px] text-gray-400 font-mono mt-1">
                          Canal: {order.paymentMethod.toUpperCase().replace('_', ' ')}
                        </span>
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50/50 border border-dashed rounded-3xl p-6">
              <span className="block font-mono text-xs text-gray-400 uppercase">Fila de distribuição limpa</span>
              <p className="text-xs text-gray-550 max-w-sm mx-auto mt-2 text-gray-400">Nenhum pedido recebido foi processado no gateway local ainda.</p>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
