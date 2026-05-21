import { createClient } from '@supabase/supabase-js';
import { Product, Order, User, Review } from '../types';

// Read values from environment
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

// True if Supabase configuration keys are provided and looks valid
export const hasSupabaseConfig = 
  supabaseUrl && 
  supabaseUrl !== 'YOUR_SUPABASE_URL' && 
  supabaseAnonKey && 
  supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase Client (might be mock client if keys are missing)
export const supabase = hasSupabaseConfig
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Initial high-fidelity technological accessories products
const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Fone Over-Ear AURA Sound ANC',
    description: 'Fone de ouvido premium com cancelamento ativo de ruído inteligente, som de alta fidelidade e bateria de 40 horas.',
    detailedDescription: 'O Fone Over-Ear AURA Sound combina materiais premium como alumínio aeroespacial e espuma de memória acústica com processamento de som de última geração de 24 bits. Seu cancelamento ativo de ruído híbrido (ANC) bloqueia ruídos ambientes indesejados, enquanto o Modo Som Ambiente permite ouvir o mundo com total clareza. Possui conetividade avançada Bluetooth 5.3 com codec LDAC para áudio de alta resolução sem fios.',
    price: 1499.00,
    originalPrice: 1799.00,
    category: 'fones',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Conexão': 'Bluetooth 5.3 / Cabo P2 de 3.5mm Included',
      'Drivers': '40mm de neodímio sob medida',
      'Cancelamento Ruído': 'ANC Híbrido Avançado de até 42dB',
      'Autonomia': 'Até 40 horas com ANC ativo / 55h com ANC desligado',
      'Carregamento': 'USB-C comcarga ultra rápida (10 min = 5 horas de uso)',
      'Peso': '260g'
    },
    rating: 4.9,
    reviewsCount: 124,
    featured: true,
    stock: 12,
    colors: ['Cinza Espacial', 'Prata Minimalista', 'Preto Obsidiana']
  },
  {
    id: 'prod_2',
    name: 'Carregador GaN AURA Charge 120W',
    description: 'Estação de carregamento ultra rápida compacta de Nitreto de Gálio (GaN) com 3 entradas USB-C e 1 USB-A.',
    detailedDescription: 'O carregador de alta performance AURA Charge utiliza tecnologia GaN Pro III para oferecer até 120W de potência pura em um chassi 40% menor do que os carregadores tradicionais. Distribuição dinâmica inteligente de energia que carrega um MacBook Pro 16\", um iPhone e uma pulseira inteligente ao mesmo tempo com total segurança e controle de superaquecimento (ActiveSense).',
    price: 389.00,
    originalPrice: 450.00,
    category: 'carregadores',
    images: [
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Tecnologia': 'Nitreto de Gálio (GaN III)',
      'Saídas': '3x USB-C (Power Delivery 3.0) + 1x USB-A (Quick Charge 4.0)',
      'Potência Máxima': '120W total distribuído dinamicamente',
      'Proteções': 'Contra sobrecarga, superaquecimento e curto-circuitos',
      'Compatibilidade': 'Universal (Smatphones, Tablets, Notebooks, Consoles)'
    },
    rating: 4.8,
    reviewsCount: 82,
    featured: true,
    stock: 25,
    colors: ['Preto Fosco', 'Branco Cerâmico']
  },
  {
    id: 'prod_3',
    name: 'Smartwatch Chronos Titanium',
    description: 'Relógio inteligente de alta durabilidade com caixa em liga de titânio escovado, tela AMOLED de 1.43\" e análise esportiva.',
    detailedDescription: 'Feito para mentes ativas e cotidianos imersivos, o AURA Chronos Titanium apresenta um design elegante e leve construído em liga de titânio grau cirúrgico, vidro de cristal de safira contra riscos e pulseira de fluoroelastômero confortável. Inclui monitor cardíaco 24h, oxímetro de pulso do sono profunda, GPS integrado de dupla frequência e suporte para mais de 100 modalidades esportivas com dados analíticos avançados de VO2 Max.',
    price: 1899.00,
    originalPrice: 2299.00,
    category: 'smartwatches',
    images: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517502884422-41eaaced0168?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Material': 'Caixa de liga de titânio com vidro cristal de safira',
      'Tela': 'AMOLED de 1.43\" de alta resolução (466 x 466 px) Always-on',
      'Resistência à água': 'Classificação militar 5 ATM (até 50 metros)',
      'Sensores': 'GPS dual, Oxímetro, Frequência Cardíaca, Giroscópio, Barômetro',
      'Bateria': 'Autonomia de até 14 dias em uso normal / 4 dias intensivo'
    },
    rating: 4.7,
    reviewsCount: 43,
    featured: true,
    stock: 8,
    colors: ['Cinza Titânio', 'Preto Mate']
  },
  {
    id: 'prod_4',
    name: 'Teclado Mecânico AURA Matrix Pro',
    description: 'Teclado mecânico ultra-compacto formato 65% com switches silenciosos lineares, iluminação RGB e tripla conexão sem fio.',
    detailedDescription: 'O AURA Matrix Pro redefine o seu espaço de trabalho. Com um layout ultra-compacto 65% que otimiza espaço sem perder as setas direcionais essenciais, ele oferece switches lineares pré-lubrificados de fábrica para digitação suave e sussurrante. Sua carcaça superior em alumínio maciço CNC confere peso e rigidez absolutos, completados por keycaps PBT de injeção dupla resistentes a desgastes.',
    price: 849.00,
    category: 'gadgets',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Layout': '65% (68 teclas) compacto refinado',
      'Conexão': 'Sem fio 2.4Ghz, Bluetooth 5.1 (até 3 dispositivos) e Cabo USB-C',
      'Teclas': 'PBT Double-Shot perfil Cherry no padrão US',
      'Bateria': '4000mAh - Até 200 horas (RGB desligado)',
      'Switches': 'AURA Silent Linear Red (Hot-swappable)'
    },
    rating: 4.9,
    reviewsCount: 31,
    featured: false,
    stock: 14,
    colors: ['Cinza Carbono', 'Chalk White']
  },
  {
    id: 'prod_5',
    name: 'Capa AURA Obsidian Carbon para iPhone 15/16',
    description: 'Case super fina de aramida híbrida com reforços em fibra de carbono fosca e anel MagSafe magnético integrado.',
    detailedDescription: 'A AURA Obsidian oferece o auge da proteção sem adicionar peso. Feita com fibra de aramida premium de grau aeroespacial (Kevlar real), esta capa é essa vezes mais forte que o aço na mesma proporção de peso. Possui uma espessura de apenas 1.1mm e um acabamento texturizado 3D que garante pegada segura e gostosa ao toque. Totalmente compatível com todos os carregadores e carteiras magnéticas MagSafe.',
    price: 249.00,
    originalPrice: 299.00,
    category: 'capinhas',
    images: [
      'https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Material': 'Fibra de Aramida Kevlar de Alta Performance de 1500D',
      'Espessura': '1.1 mm (Ultra Fina e Leve)',
      'Tecnologia': 'Ímãs de Neodímio N52 (MagSafe Extra Forte)',
      'Toque': 'Revestimento Soft-Touch antiderrapante',
      'Proteção': 'Bordas de câmera elevadas de 1.5mm em alumínio'
    },
    rating: 4.6,
    reviewsCount: 201,
    featured: false,
    stock: 45,
    colors: ['Carbono Mate', 'Carbono com Detalhe Azul', 'Carbono com Vermelho']
  },
  {
    id: 'prod_6',
    name: 'Película Glass Shield Sapphire-Grade',
    description: 'Pelicula de vidro temperado de alta sensibilidade com dureza 9H reforçada e revestimento oleofóbico avançado.',
    detailedDescription: 'Proteja a tela do seu celular contra quedas catastróficas e arranhões metálicos com a película Glass Shield Sapphire-Grade. Desenvolvida sob alta pressão mecânica e química, ela oferece resistência contra arranhões 9H incomparável e transmissão de luz de 99.9%, preservando todas as nuances da tela. Possui bordas curvas 3D ultrafinas para toque confortável nas margens da tela.',
    price: 119.00,
    category: 'peliculas',
    images: [
      'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Material': 'Vidro hiper-temperado com íons de alumínio e silicato',
      'Dureza': 'Dureza extrema 11H (escala Mohs simulada)',
      'Opacidade': 'Resistência antirreflexo com 0.3mm de espessura',
      'Revestimento': 'Oleo fóbico eletrodepositado contra marca de dedos'
    },
    rating: 5.0,
    reviewsCount: 55,
    featured: false,
    stock: 120
  },
  {
    id: 'prod_7',
    name: 'Estojo Organizador AURA Travel Pouch v2',
    description: 'Estojo organizador impermeável térmico para acessórios de tecnologia, cabos, SSDs e carregadores.',
    detailedDescription: 'Diga adeus ao caos dos cabos na mochila com o Estojo Organizador AURA Travel Organizer. Projetado com nylon balístico 840D impermeável e zíperes selados YKK, ele protege seus dispositivos de chuvas e impactos. Seu interior inteligente possui 12 elásticos de compressão de alta resistência de borracha, 3 bolsos com zíper de malha elástica e 1 compartimento acolchoado para tablets pequenos or SSDs externos.',
    price: 189.00,
    category: 'premium',
    images: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Tecido': 'Nylon Balístico Cordura de Alta Resistência a Abrasões',
      'Zíperes': 'YKK RC contra chuva e poeira',
      'Painel Interno': 'Divisórias reposicionáveis de feltro acolchoado',
      'Dimensões': '24 cm x 14 cm x 7 cm',
      'Peso Vazio': '150g'
    },
    rating: 4.8,
    reviewsCount: 46,
    featured: true,
    stock: 18,
    colors: ['Cinza Antracite', 'Verde Militar', 'Preto Minimalista']
  },
  {
    id: 'prod_8',
    name: 'Suporte de Mesa Alumínio AURA Stand',
    description: 'Suporte ergonômico giratório de mesa de alumínio usinado em CNC para tablets e notebooks finos.',
    detailedDescription: 'O AURA Stand eleva a sua tela à altura perfeitamente ergonômica para pescoço e olhos. Usinado a partir de uma liga espessa de alumínio anodizado, possui junta de fricção dupla de altíssima tração que aguenta até 5kg de força sem ceder um milímetro. Sua base conta com rolamento mecânico selado que permite rotação 360° com som mecânico que atua como clique relaxante.',
    price: 329.00,
    category: 'premium',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Material': 'Alumínio de liga aeroespacial 6061 anodizado jateado',
      'Rotação Base': '360° com encaixes de mola audíveis',
      'Proteções': 'Almofadas de silicone em gel antiderrapante',
      'Ajustes': 'Duplo eixo com pivôs de tensão mecânica ajustável',
      'Compatibilidade': 'Dispositivos de 7 polegadas a 15.6 polegadas'
    },
    rating: 4.7,
    reviewsCount: 22,
    featured: false,
    stock: 15,
    colors: ['Prata Alumínio', 'Cinza Espacial']
  }
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    productId: 'prod_1',
    userName: 'Carlos Eduardo',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    comment: 'Cancelamento de ruído impecável! Muito confortável para o dia a dia. Recomendo muito o investimento, vale cada centavo.',
    date: '2026-05-18'
  },
  {
    id: 'rev_2',
    productId: 'prod_1',
    userName: 'Mariana Silva',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    rating: 4,
    comment: 'Qualidade de construção excelente, design minimalista impecável. O som é cristalino e detalhado. No entanto, é um fone robusto que pode cansar após 6 horas sem parar.',
    date: '2026-05-15'
  },
  {
    id: 'rev_3',
    productId: 'prod_2',
    userName: 'Felipe Santos',
    rating: 5,
    comment: 'Finalmente aposentei três carregadores pesados da minha mochila. Levo apenas o AURA Charge e carrego o laptop, tablet e celular juntos na potência máxima instantânea. Espetacular!',
    date: '2026-05-10'
  },
  {
    id: 'rev_4',
    productId: 'prod_5',
    userName: 'Roberto Oliveira',
    rating: 4,
    comment: 'Super leve e muito resistente. Dá pra perceber o encaixe perfeito dos ímãs do MagSafe. O revestimento texturizado é incrível e não fica com marcas de dedo.',
    date: '2026-05-12'
  }
];

// Fallback in-memory and local-storage database state
export class FallbackDatabase {
  private static getStored<T>(key: string, initial: T): T {
    const data = localStorage.getItem(`aura_db_${key}`);
    if (!data) {
      localStorage.setItem(`aura_db_${key}`, JSON.stringify(initial));
      return initial;
    }
    try {
      return JSON.parse(data);
    } catch {
      return initial;
    }
  }

  private static setStored<T>(key: string, value: T): void {
    localStorage.setItem(`aura_db_${key}`, JSON.stringify(value));
  }

  // Get all products
  static getProducts(): Product[] {
    const products = this.getStored<Product[]>('products', INITIAL_PRODUCTS);
    
    // Auto-migrate old broken Unsplash URLs to make sure they display immediately
    let migrated = false;
    const cleanProducts = products.map(p => {
      let updatedImages = [...p.images];
      let hasUpdate = false;
      
      updatedImages = updatedImages.map(img => {
        if (img.includes('photo-1622445262465-2481c4574875') || img.includes('photo-1583863788434-e58a36330cf0')) {
          hasUpdate = true;
          return img.includes('photo-1622445262465-2481c4574875') 
            ? 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80'
            : 'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?w=800&auto=format&fit=crop&q=80';
        }
        if (img.includes('photo-1625014020903-e329f58a4990') || img.includes('photo-1603302576837-37561b2e2302') || img.includes('photo-1580870013141-8b13d9c0dec0')) {
          hasUpdate = true;
          return (img.includes('photo-1625014020903-e329f58a4990') || img.includes('photo-1580870013141-8b13d9c0dec0'))
            ? 'https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?w=800&auto=format&fit=crop&q=80'
            : 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&auto=format&fit=crop&q=80';
        }
        if (img.includes('photo-1581091226825-a6a2a5aee158')) {
          hasUpdate = true;
          return 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800&auto=format&fit=crop&q=80';
        }
        if (img.includes('photo-1609592424085-78e2286c4eef')) {
          hasUpdate = true;
          return 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80';
        }
        return img;
      });

      if (hasUpdate) {
        migrated = true;
        return { ...p, images: updatedImages };
      }
      return p;
    });

    if (migrated) {
      this.setStored('products', cleanProducts);
      return cleanProducts;
    }
    
    return products;
  }

  // Save product (Insert or Update for Admin)
  static saveProduct(product: Product): Product[] {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.push(product);
    }
    this.setStored('products', products);
    return products;
  }

  // Delete product for Admin
  static deleteProduct(productId: string): Product[] {
    const products = this.getProducts().filter(p => p.id !== productId);
    this.setStored('products', products);
    return products;
  }

  // Get Reviews for specific Product
  static getReviews(productId: string): Review[] {
    const allReviews = this.getStored<Review[]>('reviews', INITIAL_REVIEWS);
    return allReviews.filter(r => r.productId === productId);
  }

  // Add review
  static addReview(review: Review): Review {
    const allReviews = this.getStored<Review[]>('reviews', INITIAL_REVIEWS);
    allReviews.unshift(review);
    this.setStored('reviews', allReviews);

    // Update Product statistics
    const products = this.getProducts();
    const product = products.find(p => p.id === review.productId);
    if (product) {
      const prodReviews = allReviews.filter(r => r.productId === review.productId);
      const sum = prodReviews.reduce((acc, curr) => acc + curr.rating, 0);
      product.rating = Number((sum / prodReviews.length).toFixed(1));
      product.reviewsCount = prodReviews.length;
      this.saveProduct(product);
    }

    return review;
  }

  // Orders table management
  static getOrders(): Order[] {
    return this.getStored<Order[]>('orders', []);
  }

  static createOrder(order: Order): Order {
    const orders = this.getOrders();
    orders.unshift(order);
    this.setStored('orders', orders);

    // Decrement product stock inside database
    const products = this.getProducts();
    order.items.forEach(item => {
      const p = products.find(prod => prod.id === item.product.id);
      if (p) {
        p.stock = Math.max(0, p.stock - item.quantity);
        this.saveProduct(p);
      }
    });

    return order;
  }

  static updateOrderStatus(orderId: string, status: Order['status']): Order[] {
    const orders = this.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      this.setStored('orders', orders);
    }
    return orders;
  }

  // Users tables
  static getUsers(): User[] {
    const defaultUsersList: User[] = [
      {
        id: 'usr_admin',
        email: 'admin@auratech.com',
        name: 'Administrador AURA',
        isAdmin: true,
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
        createdAt: '2026-05-01'
      },
      {
        id: 'usr_demo',
        email: 'cliente@auratech.com',
        name: 'Thiago Oliveira',
        isAdmin: false,
        avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=180&auto=format&fit=crop&q=80',
        createdAt: '2026-05-10',
        address: {
          street: 'Avenida Paulista',
          number: '1000',
          complement: 'Apt 151',
          neighborhood: 'Bela Vista',
          city: 'São Paulo',
          state: 'SP',
          zipCode: '01311-000'
        }
      }
    ];
    return this.getStored<User[]>('users', defaultUsersList);
  }

  static saveUser(user: User): User {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === user.id || u.email === user.email);
    if (index >= 0) {
      users[index] = { ...users[index], ...user };
    } else {
      users.push(user);
    }
    this.setStored('users', users);
    return user;
  }
}
