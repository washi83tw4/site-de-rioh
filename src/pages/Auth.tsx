import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, Mail, Lock, User, Sparkles, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

export const Auth: React.FC = () => {
  const { login, register, showToast } = useApp();

  const [isLoginTab, setIsLoginTab] = useState(true);
  
  // Login input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Register input states
  const [name, setName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      await login(email, password);
    } catch {
      showToast('Credenciais não autorizadas pelo servidor', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !regEmail.trim()) return;
    setLoading(true);
    const success = await register(name, regEmail, regPassword);
    setLoading(false);
    if (!success) {
      showToast('Falha ao registrar nova conta', 'error');
    }
  };

  // Demo bypass triggers
  const handleDemoBypass = async (role: 'client' | 'admin') => {
    setLoading(true);
    const targetEmail = role === 'admin' ? 'admin@auratech.com' : 'cliente@auratech.com';
    await login(targetEmail, '123456');
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 sm:px-8 py-16 font-sans flex items-center justify-center min-h-[70vh]">
      
      <div className="w-full max-w-md bg-white border border-gray-200 shadow-xl rounded-3xl overflow-hidden text-left relative">
        
        {/* Dynamic header */}
        <div className="bg-gray-950 p-8 text-white relative">
          <div className="absolute top-6 right-6 opacity-25">
            <Cpu className="h-10 w-10 text-white" />
          </div>
          <span className="block font-mono text-[9px] tracking-widest text-gray-400 uppercase">
            Identidade de Segurança
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-white mt-1">
            {isLoginTab ? 'Acesse o Laboratório' : 'Crie sua Conta AURA'}
          </h2>
          <p className="text-xs text-gray-400 mt-1 leading-relaxed">
            {isLoginTab 
              ? 'Conecte-se para reaver seus favoritos, salvar seus endereços e comprar com um clique.' 
              : 'Registre-se para acumular créditos e configurar acessos prioritários.'}
          </p>
        </div>

        {/* Tab Toggle selectors */}
        <div className="grid grid-cols-2 border-b border-gray-100 bg-gray-50/50">
          <button
            id="tab-auth-login"
            onClick={() => setIsLoginTab(true)}
            className={`py-3.5 text-xs font-bold tracking-wide uppercase transition-colors border-b-2 cursor-pointer ${
              isLoginTab 
                ? 'border-gray-900 bg-white text-gray-955 text-gray-900' 
                : 'border-transparent text-gray-400 hover:text-gray-900'
            }`}
          >
            Acessar
          </button>
          <button
            id="tab-auth-register"
            onClick={() => setIsLoginTab(false)}
            className={`py-3.5 text-xs font-bold tracking-wide uppercase transition-colors border-b-2 cursor-pointer ${
              !isLoginTab 
                ? 'border-gray-900 bg-white text-gray-955 text-gray-900' 
                : 'border-transparent text-gray-400 hover:text-gray-900'
            }`}
          >
            Cadastrar
          </button>
        </div>

        {/* Dynamic body */}
        <div className="p-8">
          
          {isLoginTab ? (
            /* LOGIN WRAPPER */
            <form id="form-auth-login" onSubmit={handleLoginSubmit} className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-gray-400" /> Endereço de E-mail
                </label>
                <input
                  id="login-email-input"
                  type="email"
                  required
                  placeholder="Ex: cliente@auratech.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-950 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-gray-400" /> Senha Criptografada
                </label>
                <input
                  id="login-password-input"
                  type="password"
                  placeholder="Insira sua senha de acesso"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-950 focus:bg-white transition-all"
                />
              </div>

              <button
                id="btn-auth-login-submit"
                type="submit"
                disabled={loading}
                className="w-full h-12 mt-2 bg-gray-900 hover:bg-black text-white text-xs font-semibold rounded-xl tracking-wide transition-all shadow-sm flex items-center justify-center cursor-pointer disabled:opacity-40"
              >
                {loading ? 'Validando...' : 'Iniciar Sessão'}
              </button>
            </form>
          ) : (
            /* REGISTER WRAPPER */
            <form id="form-auth-register" onSubmit={handleRegisterSubmit} className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
                  <User className="h-3.5 w-3.5 text-gray-400" /> Nome Completo
                </label>
                <input
                  id="register-name-input"
                  type="text"
                  required
                  placeholder="Ex: Thiago de Oliveira"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-955 focus:border-gray-900 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-gray-400" /> Endereço de E-mail
                </label>
                <input
                  id="register-email-input"
                  type="email"
                  required
                  placeholder="Ex: novo@email.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-900 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-gray-400" /> Criar Senha
                </label>
                <input
                  id="register-password-input"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-gray-900 focus:bg-white transition-all"
                />
              </div>

              <button
                id="btn-auth-register-submit"
                type="submit"
                disabled={loading}
                className="w-full h-12 mt-2 bg-gray-955 bg-gray-900 hover:bg-black text-white text-xs font-semibold rounded-xl tracking-wide transition-all shadow-sm flex items-center justify-center cursor-pointer disabled:opacity-40"
              >
                {loading ? 'Cadastrando...' : 'Criar Perfil de Acesso'}
              </button>
            </form>
          )}

          {/* SIMULATION BYPASS CONTROL PANEL */}
          <div className="mt-8 pt-6 border-t border-gray-100 text-left">
            <span className="block text-[10px] font-mono font-bold tracking-wider text-gray-400 uppercase mb-3 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" /> Atalhos de Simulação
            </span>
            <p className="text-[11px] text-gray-500 leading-relaxed mb-4">
              Explore rapidamente o ecossistema conectando-se aos perfis pré-configurados do banco de simulação local:
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                id="btn-bypass-client"
                type="button"
                onClick={() => handleDemoBypass('client')}
                className="py-2.5 px-3 rounded-xl border border-gray-250 border-gray-200 hover:border-gray-900 bg-white hover:bg-gray-50 text-[11px] font-semibold text-gray-800 transition-colors cursor-pointer"
              >
                Atalho Cliente Demo
              </button>
              
              <button
                id="btn-bypass-admin"
                type="button"
                onClick={() => handleDemoBypass('admin')}
                className="py-2.5 px-3 rounded-xl border border-violet-100 hover:border-violet-400 bg-violet-50/40 text-[11px] font-semibold text-violet-700 transition-colors cursor-pointer flex items-center justify-center gap-1"
              >
                <ShieldCheck className="h-3.5 w-3.5" /> Administrador
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
