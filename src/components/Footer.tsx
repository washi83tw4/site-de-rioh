import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Cpu, Mail, Sparkles, Shield, Truck, RotateCcw, User, MessageCircle, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-white border-t border-gray-100 font-sans mt-auto">
      {/* Premium Trust Badges */}
      <div className="border-b border-gray-100 bg-gray-50/50 py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-gray-200 text-gray-900 shadow-sm">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900">Entrega Expressa Premium</h4>
              <p className="text-xs text-gray-500 mt-1">Frete grátis para todo o Brasil em compras acima de R$ 500,00.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-gray-200 text-gray-900 shadow-sm">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900">Garantia Blindada de 1 Ano</h4>
              <p className="text-xs text-gray-500 mt-1">Garantia integral em todos os acessórios com troca imediata.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-gray-200 text-gray-900 shadow-sm">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900">Devolução Sem Custos</h4>
              <p className="text-xs text-gray-500 mt-1">Até 7 dias para testar gratuitamente e devolver se não gostar.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-12 text-left">
        
        {/* Brand Information */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <button 
            onClick={() => navigateTo('home')} 
            className="flex items-center gap-2 text-left cursor-pointer group w-max"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-950 text-white shadow-sm">
              <Cpu className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="block font-sans text-lg font-bold tracking-tight text-gray-900 font-display">
                AURA<span className="text-gray-400 font-normal">.tech</span>
              </span>
            </div>
          </button>
          
          <p className="text-xs leading-relaxed text-gray-500 max-w-md">
            Criando e selecionando os melhores acessórios tecnológicos do mundo com foco em engenharia refinada, estética minimalista e toque sensorial premium.
          </p>
          
          <span className="text-[10px] font-mono text-gray-400 mt-2">
            CONTRATO E INFRAESTRUTURA: 0.1.12-ALPHA
          </span>
        </div>

        {/* Categories Directories */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <h5 className="text-xs font-mono font-semibold tracking-wider text-gray-900 uppercase">Categorias</h5>
          <ul className="flex flex-col gap-2">
            <li>
              <button onClick={() => navigateTo('products')} className="text-xs text-gray-500 hover:text-gray-900 transition-colors text-left cursor-pointer">
                Capinhas de Aramida
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('products')} className="text-xs text-gray-500 hover:text-gray-900 transition-colors text-left cursor-pointer">
                Smartwatches de Titânio
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('products')} className="text-xs text-gray-500 hover:text-gray-900 transition-colors text-left cursor-pointer">
                Estações de Carga GaN
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('products')} className="text-xs text-gray-500 hover:text-gray-900 transition-colors text-left cursor-pointer">
                Áudio de Alta Resolução
              </button>
            </li>
          </ul>
        </div>

        {/* Informações de Contato / Desenvolvedor */}
        <div className="md:col-span-4 flex flex-col gap-3">
          <h5 className="text-xs font-mono font-semibold tracking-wider text-gray-900 uppercase">Desenvolvedor</h5>
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-50 border border-gray-100 text-gray-700 shrink-0 mt-0.5">
                <User className="h-3.5 w-3.5" />
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold text-gray-950">Washington Brum Teixeira</span>
                <span className="block text-[10px] text-gray-400 font-mono mt-0.5">Software Architect / Web Dev</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-50 border border-gray-100 text-gray-700 shrink-0 mt-0.5">
                <Mail className="h-3.5 w-3.5" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-gray-400 font-mono">E-mail de Trabalho</span>
                <a href="mailto:washi.webdev@gmail.com" className="text-xs font-semibold text-gray-700 hover:text-black transition-colors block mt-0.5 break-all hover:underline">
                  washi.webdev@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600 shrink-0 mt-0.5">
                <MessageCircle className="h-3.5 w-3.5 fill-current" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-gray-400 font-mono">WhatsApp</span>
                <a 
                  href="https://wa.me/5551992686368"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors mt-0.5 hover:underline"
                >
                  +55 (51) 99268-6368
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Advanced elegant newsletter design */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h5 className="text-xs font-mono font-semibold tracking-wider text-gray-900 uppercase flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
            Nossa Newsletter
          </h5>
          <p className="text-xs text-gray-500 leading-relaxed">
            Cadastre-se para receber convites para lançamentos de produtos limitados de forma antecipada.
          </p>
          
          {subscribed ? (
            <div className="rounded-xl bg-gray-950 p-4 font-sans text-xs text-white">
              <span className="block font-semibold">✓ Inscrição confirmada!</span>
              <span className="block text-gray-400 mt-1">Verifique seu e-mail para resgatar seu desconto AURA10.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2 relative">
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Insira seu e-mail..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-4 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-900 focus:bg-white transition-all focus:ring-1 focus:ring-gray-900"
              />
              <button 
                type="submit"
                className="h-11 px-5 bg-gray-900 hover:bg-black text-white text-xs font-semibold rounded-xl tracking-wide transition-all shadow-sm shrink-0 cursor-pointer"
              >
                Assinar
              </button>
            </form>
          )}
        </div>

      </div>

      <div className="border-t border-gray-105 border-gray-100 py-8 bg-gray-50/40 text-left">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-gray-400 text-center sm:text-left">
              &copy; {new Date().getFullYear()} AURA.tech. Sofisticação técnica e design autoral.
            </span>
            <div className="flex gap-3 shrink-0">
              <span className="text-[10px] font-mono text-gray-400 border border-gray-200 rounded-md px-2 py-0.5 bg-white">
                REACT 19
              </span>
              <span className="text-[10px] font-mono text-gray-400 border border-gray-200 rounded-md px-2 py-0.5 bg-white">
                TAILWIND 4
              </span>
            </div>
          </div>
          
          <p className="text-[11px] leading-relaxed text-gray-400/80 border-t border-gray-100 pt-4 text-center sm:text-left">
            Este é um projeto conceitual desenvolvido exclusivamente para fins de demonstração, testes técnicos e composição de portfólio de desenvolvimento web.
          </p>
        </div>
      </div>
    </footer>
  );
};
