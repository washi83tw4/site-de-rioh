import React from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight, Sparkles, ShieldCheck, Watch, Headphones, Zap, Compass, RefreshCw, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const { products, navigateTo } = useApp();

  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  const categories = [
    { id: 'fones', name: 'Áudio', icon: Headphones, count: '3+ itens' },
    { id: 'smartwatches', name: 'Wearables', icon: Watch, count: '2+ itens' },
    { id: 'carregadores', name: 'Energia', icon: Zap, count: '2+ itens' },
    { id: 'capinhas', name: 'Proteção', icon: ShieldCheck, count: '10+ itens' },
    { id: 'gadgets', name: 'Gadgets', icon: Cpu, count: '4+ itens' },
    { id: 'premium', name: 'Premium', icon: Compass, count: '5+ itens' }
  ];

  return (
    <div className="flex flex-col gap-10 sm:gap-16 pb-12 sm:pb-20 font-sans">
      
      {/* Premium Hero Banner Section */}
      <section className="relative overflow-hidden bg-neutral-50/50 py-10 sm:py-24 border-b border-gray-100">
        <div className="absolute inset-0 z-0 bg-radial-[circle_800px_at_100%_200px] from-gray-200/40 to-transparent"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          
          <div className="lg:col-span-6 flex flex-col items-start gap-4 sm:gap-6 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wide uppercase bg-gray-950 text-white shadow-sm">
              <Sparkles className="h-2.5 w-2.5 text-yellow-300 fill-yellow-300" /> Coleção Atômica
            </span>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-950 leading-[1.15] font-display">
              Acessórios que elevam sua engenharia pessoal.
            </h1>
            
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-lg font-sans">
              Construídos com ligas de titânio aeroespacial, fibras de aramida Kevlar® e carregamento ultra rápido de Nitreto de Gálio. A fusão absoluta entre alta tecnologia e o mais puro design industrial.
            </p>
            
            <div className="flex flex-row gap-2.5 w-full sm:w-auto mt-2">
              <button
                id="btn-hero-shop"
                onClick={() => navigateTo('products')}
                className="inline-flex h-10 sm:h-12 items-center justify-center gap-1.5 rounded-full bg-gray-950 hover:bg-black text-white px-5 sm:px-8 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0 shrink-0"
              >
                Explorar Loja <ArrowRight className="h-3.5 w-3.5" />
              </button>
              
              <button
                id="btn-hero-learn"
                onClick={() => {
                  const el = document.getElementById('phil_section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex h-10 sm:h-12 items-center justify-center rounded-full border border-gray-200/80 bg-white hover:border-gray-950 text-gray-700 hover:text-black px-4 sm:px-6 text-xs sm:text-sm font-bold transition-all cursor-pointer"
              >
                Filosofia
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center mt-4 lg:mt-0">
            <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-white/80 bg-white/40 backdrop-blur-md">
              <img
                referrerPolicy="no-referrer"
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
                alt="Fones de ouvido premium AURA"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/75 via-transparent to-transparent flex items-end p-5 sm:p-8">
                <div className="text-white text-left">
                  <span className="block font-mono text-[9px] tracking-widest uppercase text-gray-300">Destaque de Engenharia</span>
                  <span className="block font-sans text-sm sm:text-lg font-bold mt-0.5 leading-tight text-white">Fone Over-Ear AURA Sound ANC</span>
                  <button 
                    onClick={() => navigateTo('product-detail', 'prod_1')}
                    className="mt-2.5 inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-white/90 hover:text-white underline cursor-pointer"
                  >
                    Ver detalhes <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Categories Interactive Hub */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 w-full">
        <div className="flex flex-row items-baseline justify-between gap-3 mb-6 sm:mb-10 text-left">
          <div>
            <h2 className="text-lg sm:text-2xl font-black tracking-tight text-gray-950 font-display">Filtros por Categoria</h2>
            <p className="text-xs text-gray-500 mt-1 hidden sm:block">Produtos meticulosamente classificados para sua comodidade</p>
          </div>
          <button
            onClick={() => navigateTo('products')}
            className="inline-flex items-center gap-1 text-xs font-bold text-gray-900 hover:underline shrink-0"
          >
            Ver todos <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                id={`cat-btn-${cat.id}`}
                key={cat.id}
                onClick={() => {
                  navigateTo('products');
                }}
                className="flex flex-col items-center gap-2.5 p-3.5 sm:p-6 bg-white border border-neutral-100 hover:border-gray-950 rounded-xl sm:rounded-2xl transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer group text-center"
              >
                <div className="flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-neutral-50 text-gray-900 group-hover:bg-gray-950 group-hover:text-white transition-colors duration-300">
                  <Icon className="h-5 sm:h-6 w-5 sm:w-6" />
                </div>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-gray-900 leading-none">{cat.name}</span>
                  <span className="block text-[9px] font-mono text-gray-400 mt-1">{cat.count}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Products Section - Estilizado com Grid de 2 Colunas no Mobile */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 w-full">
        <div className="flex flex-row items-baseline justify-between gap-3 mb-6 sm:mb-10 text-left">
          <div>
            <h2 className="text-lg sm:text-2xl font-black tracking-tight text-gray-950 font-display">Os Mais Procurados</h2>
            <p className="text-xs text-gray-500 mt-1 hidden sm:block">Lançamentos de tiragem limitada elogiados pela crítica internacional</p>
          </div>
          <button
            onClick={() => navigateTo('products')}
            className="inline-flex items-center gap-1 text-xs font-bold text-gray-900 hover:underline shrink-0"
          >
            Completo <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Premium Design Philosophy - Bento Grid Style (Dark Premium Tech) */}
      <section id="phil_section" className="bg-gray-950 text-white py-12 sm:py-20 border-y border-neutral-900/40 text-left">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-5 flex flex-col items-start gap-4 sm:gap-6">
            <span className="px-2.5 py-1 bg-white/10 rounded-full text-[9px] font-mono tracking-widest uppercase text-gray-300">
              Engenharia Sensorial
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight font-display text-white">
              Projetado para durar. Criado para impressionar o toque.
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
              Diferente de marcas comuns, cada revestimento e anel magnético nos laboratórios AURA passa por testes de estresse térmico e estrutural profundos.
            </p>

            <div className="flex flex-col gap-3.5 mt-2">
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs text-gray-300 font-semibold font-sans">Dureza militar extrema de impacto</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs text-gray-300 font-semibold font-sans">Semicondutores GaN de alta eficiência térmica</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                  <RefreshCw className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs text-gray-300 font-semibold font-sans">Toque acetinado livre de marcas de óleo digital</span>
              </div>
            </div>
          </div>

          {/* Bento Grid Visualizer - Reduzido e otimizado para celulares */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            
            <div className="p-4 sm:p-6 rounded-2xl bg-neutral-900 border border-neutral-800/60 flex flex-col justify-between aspect-auto">
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block mb-4">Estrutura de Titânio</span>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white mt-1">Liga Aeroespacial TC4</h4>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-1 leading-relaxed">
                  Utilizada na cobertura de fones por ser altamente resistente a riscos e livre de níquel.
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-neutral-900 border border-neutral-800/60 flex flex-col justify-between aspect-auto">
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block mb-4">Fibra Dupont Kevlar®</span>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white mt-1">Proteção de Nível Balístico</h4>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-1 leading-relaxed">
                  Cinco vezes mais durável do que o aço em capas ultra finas de smartphone com textura 3D natural.
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-neutral-900 border border-neutral-800/60 flex flex-col justify-between aspect-auto">
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block mb-4">Cristal de Safira</span>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white mt-1">Transparência Infinita</h4>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-1 leading-relaxed">
                  Vidro reforçado contra ranhuras de areia ou atrito metálico do dia-a-dia.
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-neutral-900 border border-neutral-800/60 flex flex-col justify-between aspect-auto">
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block mb-4">Energia Inteligente</span>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white mt-1">Proteção ActiveSense</h4>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-1 leading-relaxed">
                  Monitoramento térmico 40 vezes por segundo para resguardar a integridade da bateria.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Tech Leads Testimonials */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 w-full bg-white text-left">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-gray-950 font-display">Aprovado pela Comunidade</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Elogiado por quem constrói e projeta o futuro digital</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
          <div className="p-5 sm:p-8 rounded-2xl bg-neutral-50/50 border border-neutral-100 flex flex-col justify-between shadow-xs">
            <p className="text-xs text-gray-600 leading-relaxed italic font-sans">
              "O Fone AURA ANC revolucionou minhas sessões de código. O cancelamento de ruído é simplesmente impecável e as conchas são confortáveis mesmo após horas de música contínua."
            </p>
            <div className="flex items-center gap-3 mt-5 sm:mt-6">
              <div className="h-8.5 w-8.5 rounded-full bg-gray-200 overflow-hidden shrink-0">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80" alt="Henrique D." className="h-full w-full object-cover" />
              </div>
              <div>
                <span className="block text-xs font-bold text-gray-950 leading-none">Henrique D.</span>
                <span className="block text-[9px] text-gray-400 font-mono mt-1">Senior iOS Architect</span>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-8 rounded-2xl bg-neutral-50/50 border border-neutral-100 flex flex-col justify-between shadow-xs">
            <p className="text-xs text-gray-600 leading-relaxed italic font-sans">
              "A capa de aramida é incrivelmente fina e leve. Praticamente não altera a ergonomia do celular, e o acabamento texturizado 3D oferece um grip fantástico."
            </p>
            <div className="flex items-center gap-3 mt-5 sm:mt-6">
              <div className="h-8.5 w-8.5 rounded-full bg-gray-200 overflow-hidden shrink-0">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Patricia Mendes" className="h-full w-full object-cover" />
              </div>
              <div>
                <span className="block text-xs font-bold text-gray-950 leading-none">Patricia Mendes</span>
                <span className="block text-[9px] text-gray-400 font-mono mt-1">Industrial Designer</span>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-8 rounded-2xl bg-neutral-50/50 border border-neutral-100 flex flex-col justify-between shadow-xs">
            <p className="text-xs text-gray-600 leading-relaxed italic font-sans">
              "A estação de carga GaN carrega o notebook e meu smartphone de forma ultra-rápida. Design minimalista robusto que combinou perfeitamente com meu setup de trabalho."
            </p>
            <div className="flex items-center gap-3 mt-5 sm:mt-6">
              <div className="h-8.5 w-8.5 rounded-full bg-gray-200 overflow-hidden shrink-0">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" alt="Lucas Ribeiro" className="h-full w-full object-cover" />
              </div>
              <div>
                <span className="block text-xs font-bold text-gray-950 leading-none font-sans">Lucas Ribeiro</span>
                <span className="block text-[9px] text-gray-400 font-mono mt-1">DevOps Specialist</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
