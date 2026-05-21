import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Order, ShippingAddress } from '../types';
import { CreditCard, QrCode, ClipboardCheck, ArrowLeft, ShieldCheck, CheckCircle, Receipt, Printer, Landmark, ShoppingBag } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { 
    cart, 
    currentUser, 
    createOrder, 
    navigateTo, 
    showToast 
  } = useApp();

  // If user is not logged in, mount prompt
  useEffect(() => {
    if (!currentUser) {
      showToast('Por favor, faça login para prosseguir para o checkout', 'info');
      navigateTo('login');
    }
  }, [currentUser, navigateTo]);

  // If cart is empty and order wasn't just created, fallback as well
  useEffect(() => {
    if (cart.length === 0 && !completedOrder) {
      navigateTo('cart');
    }
  }, [cart]);

  // Form states
  const [email, setEmail] = useState(currentUser?.email || '');
  const [name, setName] = useState(currentUser?.name || '');
  const [zipCode, setZipCode] = useState(currentUser?.address?.zipCode || '');
  const [street, setStreet] = useState(currentUser?.address?.street || '');
  const [number, setNumber] = useState(currentUser?.address?.number || '');
  const [complement, setComplement] = useState(currentUser?.address?.complement || '');
  const [neighborhood, setNeighborhood] = useState(currentUser?.address?.neighborhood || '');
  const [city, setCity] = useState(currentUser?.address?.city || '');
  const [state, setState] = useState(currentUser?.address?.state || '');

  // Payment states
  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('credit_card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [installments, setInstallments] = useState('1');

  // Completed status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!currentUser) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = subtotal > 500 ? 0 : 25;
  const finalTotal = subtotal + shippingCost; // simplificado (cupons limpos preliminarmente ao carrinho se aplicados)

  // Quick helper to fill zip coordinates mock
  const handleZipCodeBlur = () => {
    if (zipCode.replace(/\D/g, '').length === 8) {
      setStreet('Alameda Lorena');
      setNeighborhood('Jardins');
      setCity('São Paulo');
      setState('SP');
      showToast('Endereço completado pelo CEP (Simulação)', 'success');
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!street || !number || !neighborhood || !city || !state || !zipCode) {
      showToast('Por favor, preencha todos os campos do endereço', 'error');
      return;
    }

    if (paymentMethod === 'credit_card') {
      if (!cardNumber || !cardHolder || !cardExpiry || !cardCvv) {
        showToast('Preencha os dados do cartão de crédito', 'error');
        return;
      }
    }

    setIsSubmitting(true);

    const address: ShippingAddress = {
      street,
      number,
      complement: complement || undefined,
      neighborhood,
      city,
      state,
      zipCode
    };

    try {
      // Create Order simulates DB latency
      setTimeout(async () => {
        const order = await createOrder(paymentMethod, address);
        setCompletedOrder(order);
        setIsSubmitting(false);
        showToast('Pedido compilado! Nota fiscal gerada.', 'success');
      }, 1500);
    } catch (err: any) {
      showToast(err.message || 'Erro ao emitir ordem', 'error');
      setIsSubmitting(false);
    }
  };

  // SUCCESS INVOICE STATE LAYOUT
  if (completedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 font-sans text-left">
        
        {/* Animated Banner Badge */}
        <div className="text-center flex flex-col items-center mb-10">
          <div className="h-16 w-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-4 border border-green-200">
            <CheckCircle className="h-10 w-10 animate-bounce" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">Pedido Confirmado!</h1>
          <p className="text-sm text-gray-500 mt-1.5 max-w-md">
            Parabéns! Sua transação foi aprovada pelo sistema financeiro e os preparativos de envio já começaram.
          </p>
        </div>

        {/* INVOICE DESIGN COMPONENT */}
        <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-lg relative bg-[radial-gradient(#f3f4f6_1.5px,transparent_1.5px)] bg-[size:16px_16px]">
          
          {/* Top Notch Brand Banner header */}
          <div className="bg-gray-950 p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-gray-900">
            <div className="flex items-center gap-2">
              <span className="font-sans text-lg font-bold tracking-tight">AURA<span className="text-gray-400 font-normal">.tech</span></span>
              <span className="text-[10px] font-mono border border-white/20 rounded px-1.5 py-0.5 text-gray-400 bg-white/5 lowercase">invoice</span>
            </div>
            
            <div className="text-left sm:text-right font-mono text-xs">
              <span className="block font-bold">RECIBO ID: {completedOrder.id}</span>
              <span className="block text-gray-400 mt-0.5">SÉRIE ELETRÔNICA: {completedOrder.invoiceNumber}</span>
              <span className="block text-gray-400 mt-0.5">DATA: {completedOrder.date}</span>
            </div>
          </div>

          <div className="p-8 flex flex-col gap-8 bg-white/95 backdrop-blur-xs">
            
            {/* Shipping Destinatary info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs leading-relaxed border-b border-gray-100 pb-8">
              <div>
                <span className="block font-mono font-bold uppercase tracking-wider text-gray-400 mb-2">Cobrado de</span>
                <span className="block font-bold text-gray-900">{completedOrder.userName}</span>
                <span className="block text-gray-500">{completedOrder.userEmail}</span>
                <span className="block text-gray-500 font-mono mt-0.5">Sessão: {completedOrder.userId}</span>
              </div>
              <div>
                <span className="block font-mono font-bold uppercase tracking-wider text-gray-400 mb-2">Endereço de Entrega</span>
                <span className="block font-medium text-gray-900">
                  {completedOrder.address.street}, {completedOrder.address.number}
                </span>
                {completedOrder.address.complement && (
                  <span className="block text-gray-500">Complemento: {completedOrder.address.complement}</span>
                )}
                <span className="block text-gray-500">
                  Bairro: {completedOrder.address.neighborhood} / CEP: {completedOrder.address.zipCode}
                </span>
                <span className="block text-gray-550 font-semibold">{completedOrder.address.city} - {completedOrder.address.state}</span>
              </div>
            </div>

            {/* Dynamic payment guidelines or details (PIX / BOLETO barcode) */}
            <div className="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Receipt className="h-4 w-4 text-gray-900" /> Detalhes do Pagamento ({completedOrder.paymentMethod.toUpperCase().replace('_', ' ')})
              </h3>
              
              {completedOrder.paymentMethod === 'credit_card' ? (
                <div>
                  <p className="text-xs text-gray-650 leading-relaxed text-gray-500">
                    Transação de cartão autorizada via adquirente criptografada. O valor foi lançado em sua fatura com a identificação <span className="font-bold font-mono text-gray-900">AURA*ACC STORE</span>.
                  </p>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 border border-green-100 text-green-600 rounded-lg text-[10px] font-mono font-bold mt-3">
                    <ShieldCheck className="h-3.5 w-3.5" /> LIQUIDAÇÃO INSTANTÂNEA OK
                  </span>
                </div>
              ) : completedOrder.paymentMethod === 'pix' ? (
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="h-28 w-28 bg-white border border-gray-200 rounded-xl flex items-center justify-center p-2 shadow-xs">
                    <QrCode className="h-24 w-24 text-gray-900" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Para liquidar via **Pix**, abra o aplicativo de seu banco e escaneie o código dinâmico gerado acima, ou utilize a chave Pix abaixo:
                    </p>
                    
                    <div className="flex items-center gap-2 mt-3 p-2 border border-gray-200 bg-white rounded-xl">
                      <span className="text-[10px] font-mono text-gray-500 truncate flex-grow">
                        00020101021226830014br.gov.bcb.pix2561api.auratech.com/payment/{completedOrder.id}
                      </span>
                      <button
                        onClick={() => {
                          showToast('Chave Copiada!', 'success');
                        }}
                        className="p-1 px-3 bg-gray-100 hover:bg-gray-200 rounded-lg text-[10px] font-bold text-gray-800 transition-colors cursor-pointer"
                      >
                        Copiar
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-xs text-gray-650 leading-relaxed text-gray-500">
                    Boleto gerado com sucesso. Efetue o pagamento em qualquer agência bancária, lotérica ou internet banking até o vencimento.
                  </p>
                  <div className="mt-3 p-3 font-mono text-xs border border-gray-200 bg-white rounded-xl tracking-wider text-center select-all cursor-pointer">
                    34191.79001 01043.513184 91020.150008 7 93240000{Math.floor(completedOrder.total)}
                  </div>
                </div>
              )}
            </div>

            {/* Selected products table listing */}
            <div>
              <span className="block font-mono font-bold uppercase tracking-wider text-gray-400 text-xs mb-3">Especificações dos Itens</span>
              <div className="flex flex-col gap-3">
                {completedOrder.items.map((item, id) => (
                  <div key={id} className="flex justify-between items-center text-xs pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                    <div className="text-left">
                      <span className="font-bold text-gray-900 block leading-tight">{item.product.name}</span>
                      <span className="text-[10px] font-mono text-gray-400 block mt-0.5 leading-none">
                        Qtd: {item.quantity} / {item.selectedColor || 'Padrão'} {item.selectedSize ? `/ ${item.selectedSize}` : ''}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-gray-950">
                      {(item.product.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <hr className="border-gray-150 border-gray-100" />

            {/* Calculations summaries */}
            <div className="flex flex-col gap-3 font-medium text-xs text-gray-500">
              <div className="flex justify-between items-center">
                <span>Subtotal bruto</span>
                <span className="font-mono text-gray-905 font-bold">
                  {completedOrder.subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Entrega Expressa</span>
                <span className="font-mono text-gray-905 font-medium">
                  {completedOrder.shippingCost === 0 ? 'Grátis' : completedOrder.shippingCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
              {completedOrder.discount > 0 && (
                <div className="flex justify-between items-center text-green-600">
                  <span>Descontos promocionais</span>
                  <span className="font-mono font-bold">
                    -{completedOrder.discount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
              )}
              
              <div className="flex justify-between items-baseline pt-4 border-t border-gray-100 text-sm">
                <span className="font-bold text-gray-905">Total Final</span>
                <span className="text-lg font-bold font-sans text-gray-950">
                  {completedOrder.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
            </div>

          </div>

          {/* Tearable bottom edge graphic */}
          <div className="h-2 bg-gray-200/50 flex w-full justify-between gap-1 overflow-hidden">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} className="h-4 w-4 bg-gray-100 rounded-full flex-shrink-0 -mt-2"></div>
            ))}
          </div>

        </div>

        {/* Support Buttons print and profile */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            id="invoice-print-btn"
            onClick={() => window.print()}
            className="flex-grow h-11 inline-flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-semibold text-gray-800 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" /> Imprimir Documento Fiscal
          </button>
          
          <button
            id="invoice-return-btn"
            onClick={() => navigateTo('profile')}
            className="flex-grow h-11 inline-flex items-center justify-center gap-1.5 bg-gray-955 bg-gray-900 hover:bg-black text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Acompanhar Meus Pedidos <ArrowLeft className="h-4 w-4 rotate-180" />
          </button>
        </div>

      </div>
    );
  }

  // STANDARD CHECKOUT BILLING FIELDS
  return (
    <div className="mx-auto max-w-7xl px-6 sm:px-8 py-10 font-sans">
      
      {/* Header navigations */}
      <div className="flex items-center gap-3 mb-8">
        <button
          id="btn-back-checkout-to-cart"
          onClick={() => navigateTo('cart')}
          className="p-2 border border-gray-200 rounded-xl text-gray-500 hover:text-gray-950 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="text-left">
          <h1 className="text-2xl font-bold tracking-tight text-gray-950">Fechamento Seguro</h1>
          <p className="text-xs text-gray-400 mt-0.5">Preencha seus canais de entrega e finalize seu pagamento criptografado.</p>
        </div>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: CONTACT, DELIVERY AND PAYMENT SPECS */}
        <div className="lg:col-span-8 flex flex-col gap-6 text-left">
          
          {/* Step 1: Contato e Logística */}
          <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-xs">
            <h2 className="text-sm font-mono font-bold tracking-wider text-gray-400 uppercase mb-4 flex items-center gap-2">
              <span className="h-4 w-4 rounded-full bg-gray-900 text-[10px] flex items-center justify-center text-white font-mono font-semibold">1</span>
              Contato e Entrega
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Endereço de E-mail</label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  placeholder="Seu melhor e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-950 focus:bg-white"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Nome de Contato Completo</label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  placeholder="Nome de quem recebe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-950 focus:bg-white"
                />
              </div>

              {/* CEP */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Código Postal (CEP)</label>
                <input
                  id="checkout-zip"
                  type="text"
                  required
                  maxLength={9}
                  placeholder="00000-000"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  onBlur={handleZipCodeBlur}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:outline-none focus:border-gray-950 focus:bg-white"
                />
              </div>

              {/* Logradouro */}
              <div className="md:col-span-4">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Rua / Logradouro</label>
                <input
                  id="checkout-street"
                  type="text"
                  required
                  placeholder="Av, Rua, Travessa..."
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-950 focus:bg-white"
                />
              </div>

              {/* Num */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Número</label>
                <input
                  id="checkout-number"
                  type="text"
                  required
                  placeholder="Ex: 50"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-950 focus:bg-white"
                />
              </div>

              {/* Complemento */}
              <div className="md:col-span-4">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Complemento / Referência</label>
                <input
                  id="checkout-complement"
                  type="text"
                  placeholder="Apt, Bloco, Travessas..."
                  value={complement}
                  onChange={(e) => setComplement(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-950 focus:bg-white"
                />
              </div>

              {/* Bairro */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Bairro</label>
                <input
                  id="checkout-neighborhood"
                  type="text"
                  required
                  placeholder="Nome do Bairro"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-950 focus:bg-white"
                />
              </div>

              {/* Cidade */}
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Cidade</label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  placeholder="Cidade de Entrega"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-950 focus:bg-white"
                />
              </div>

              {/* Estado */}
              <div className="md:col-span-1">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">UF</label>
                <input
                  id="checkout-state"
                  type="text"
                  required
                  maxLength={2}
                  placeholder="SP"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 text-center font-mono uppercase focus:outline-none focus:border-gray-950 focus:bg-white"
                />
              </div>

            </div>
          </div>

          {/* Step 2: Método de Pagamento */}
          <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-xs">
            <h2 className="text-sm font-mono font-bold tracking-wider text-gray-400 uppercase mb-4 flex items-center gap-2">
              <span className="h-4 w-4 rounded-full bg-gray-900 text-[10px] flex items-center justify-center text-white font-mono font-semibold">2</span>
              Método de Pagamento
            </h2>

            {/* Selection tab buttons */}
            <div className="grid grid-cols-3 gap-3 mb-6 bg-gray-50 p-1.5 rounded-xl border border-gray-200/50">
              
              {/* Credit card */}
              <button
                id="btn-method-cc"
                type="button"
                onClick={() => setPaymentMethod('credit_card')}
                className={`py-3 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1.5 text-xs font-bold cursor-pointer transition-all ${
                  paymentMethod === 'credit_card' 
                    ? 'bg-white shadow-xs text-gray-900' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <CreditCard className="h-4 w-4" /> Cartão
              </button>

              {/* Pix */}
              <button
                id="btn-method-pix"
                type="button"
                onClick={() => setPaymentMethod('pix')}
                className={`py-3 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1.5 text-xs font-bold cursor-pointer transition-all ${
                  paymentMethod === 'pix'
                    ? 'bg-white shadow-xs text-gray-900'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <QrCode className="h-4 w-4" /> Pix 10% OFF
              </button>

              {/* Boleto */}
              <button
                id="btn-method-boleto"
                type="button"
                onClick={() => setPaymentMethod('boleto')}
                className={`py-3 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1.5 text-xs font-bold cursor-pointer transition-all ${
                  paymentMethod === 'boleto'
                    ? 'bg-white shadow-xs text-gray-900'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Landmark className="h-4 w-4" /> Boleto
              </button>

            </div>

            {/* Render dependent inputs based on active tab */}
            {paymentMethod === 'credit_card' && (
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4 animate-in fade-in duration-200">
                <div className="md:col-span-3">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Número do Cartão</label>
                  <input
                    id="cc-number"
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 '))}
                    className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono text-gray-905 focus:outline-none focus:border-gray-950 focus:bg-white"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Nome Impresso no Cartão</label>
                  <input
                    id="cc-holder"
                    type="text"
                    placeholder="JOÃO O SILVA"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                    className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-905 uppercase focus:outline-none focus:border-gray-950 focus:bg-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Vencimento</label>
                  <input
                    id="cc-expiry"
                    type="text"
                    maxLength={5}
                    placeholder="MM/AA"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono text-gray-905 focus:outline-none focus:border-gray-950 focus:bg-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">CVV / Seg</label>
                  <input
                    id="cc-cvv"
                    type="password"
                    maxLength={4}
                    placeholder="000"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                    className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono text-gray-905 focus:outline-none focus:border-gray-950 focus:bg-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Parcelas</label>
                  <select
                    id="cc-installments"
                    value={installments}
                    onChange={(e) => setInstallments(e.target.value)}
                    className="w-full h-10 px-2 bg-gray-55/60 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none text-gray-800"
                  >
                    <option value="1">À vista - sem juros</option>
                    <option value="2">2x de {(finalTotal / 2).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} sem juros</option>
                    <option value="3">3x de {(finalTotal / 3).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} sem juros</option>
                    <option value="4">4x de {(finalTotal / 4).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} sem juros</option>
                    <option value="6">6x de {(finalTotal / 6).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} sem juros</option>
                    <option value="12">12x de {(finalTotal * 1.08 / 12).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} com juros</option>
                  </select>
                </div>
              </div>
            )}

            {paymentMethod === 'pix' && (
              <div className="p-4 bg-violet-50/50 border border-violet-100 rounded-xl text-left animate-in fade-in duration-200">
                <p className="text-xs text-violet-850 leading-relaxed text-violet-750">
                  ⚡ O pagamento por Pix garante **aprovação instantânea** do pedido no estoque e **10% de desconto adicional** no subtotal (desconto calculado por nossa chave Pix integrada).
                </p>
                <p className="text-xs text-gray-400 mt-2 font-mono">
                  O QR Code e a chave de cópia serão apresentados na tela imediatamente após clicar no botão Confirmar Compra de segurança.
                </p>
              </div>
            )}

            {paymentMethod === 'boleto' && (
              <div className="p-4 bg-orange-50/50 border border-orange-100 rounded-xl text-left animate-in fade-in duration-200">
                <p className="text-xs text-orange-850 leading-relaxed text-orange-750">
                  ⌛ A compensação do boleto leva de **1 a 2 dias úteis**. O vencimento ocorrerá em 72 horas corridas a contar da emissão.
                </p>
                <p className="text-xs text-gray-400 mt-2 font-mono">
                  O código numérico digitável será disponibilizado assim que você concluir o pedido abaixo.
                </p>
              </div>
            )}

          </div>

        </div>

        {/* RIGHT COLUMN: RECAP ITEMS TABLE SUMMARY */}
        <div className="lg:col-span-4 bg-white border border-gray-100 rounded-2xl p-6 shadow-xs text-left sticky top-28 flex flex-col gap-6">
          <h3 className="text-base font-bold text-gray-900 font-sans border-b border-gray-50 pb-3">Resumo dos Produtos</h3>
          
          {/* Scrollable products list recap */}
          <div className="flex flex-col gap-4 max-h-60 overflow-y-auto pr-1">
            {cart.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <div className="h-12 w-12 rounded-lg overflow-hidden bg-gray-50 border flex-shrink-0">
                  <img referrerPolicy="no-referrer" src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-grow min-w-0">
                  <span className="block text-xs font-bold text-gray-900 truncate leading-tight">{item.product.name}</span>
                  <span className="block text-[10px] font-mono text-gray-400 mt-0.5 uppercase leading-none">
                    Qtd: {item.quantity} {item.selectedColor ? `/ ${item.selectedColor}` : ''}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-gray-950 flex-shrink-0">
                  {(item.product.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
            ))}
          </div>

          <hr className="border-gray-50" />

          {/* Pricing computations */}
          <div className="flex flex-col gap-3.5 text-xs text-gray-500 font-medium">
            <div className="flex justify-between items-center text-xs">
              <span>Subtotal dos itens</span>
              <span className="font-mono text-gray-900 font-bold">
                {subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>
            
            <div className="flex justify-between items-center text-xs">
              <span>Entrega Expressa</span>
              <span className="font-mono text-gray-900 font-bold">
                {shippingCost === 0 ? 'Grátis' : shippingCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>

            <hr className="border-gray-50 my-1" />

            <div className="flex justify-between items-baseline text-sm">
              <span className="font-bold text-gray-900">Total Devido</span>
              <span className="text-lg font-bold font-sans text-gray-950">
                {finalTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>
          </div>

          {/* Actions confirming purchase */}
          <div className="mt-2 text-center">
            <button
              id="btn-confirm-checkout-order"
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 inline-flex items-center justify-center rounded-xl bg-gray-955 bg-gray-900 hover:bg-black text-white text-sm font-semibold tracking-wide transition-all shadow-md disabled:bg-gray-300 disabled:text-gray-400 cursor-pointer"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-1">Efetivando transação...</span>
              ) : (
                'Confirmar Compra'
              )}
            </button>
            
            <span className="block text-[10px] text-gray-400 mt-3 leading-relaxed flex items-center justify-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-green-600" /> Transação Criptografada SSL de 256 bits
            </span>
          </div>

        </div>

      </form>

    </div>
  );
};
