import React, { useState } from 'react';
import { Eye, EyeOff, Heart, Lock, Mail, Phone, User, X } from 'lucide-react';
import { ImgWithFallback } from '../components/ImgWithFallback';
import { usePetSync } from '../context/PetSyncContext';
import { ASSETS } from '../data/initialData';

export function AuthScreen({ initialMode = 'login' }: { initialMode?: 'login' | 'register' }) {
  const { navigate, loginOrRegister, user } = usePetSync();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  // Login form state
  const [loginEmail, setLoginEmail] = useState(user.email);
  const [loginPassword, setLoginPassword] = useState('••••••••');
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [keepConnected, setKeepConnected] = useState(true);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPass, setShowRegPass] = useState(false);

  // Password recovery modal
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState(user.email);
  const [recoverySent, setRecoverySent] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginOrRegister({ email: loginEmail });
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginOrRegister({
      name: regName.trim() || user.name,
      email: regEmail.trim() || user.email,
      phone: regPhone.trim() || user.phone,
    });
  };

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col justify-center">
      <main className="w-full max-w-[420px] lg:max-w-5xl mx-auto min-h-screen lg:min-h-0 px-5 lg:px-10 py-6 lg:py-12 flex flex-col justify-between gap-6">
        {/* Top Brand Header */}
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('splash')}
            className="inline-flex items-center gap-2 cursor-pointer"
          >
            <ImgWithFallback
              src={ASSETS.logo}
              alt="Logo PetSync"
              className="w-10 h-10 object-contain mix-blend-multiply shrink-0"
            />
            <span className="font-headline text-xl font-bold text-on-surface">
              PetSync
            </span>
          </button>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rosa-tint text-on-rosa-tint font-label text-[11px] font-semibold">
            <Heart className="w-3.5 h-3.5" aria-hidden="true" />
            Cuidado &amp; GPS
          </span>
        </header>

        {/* Responsive Content Grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 lg:items-stretch flex-1">
          {/* Dog & Cat Illustration Card */}
          <section className="lg:col-span-6 bg-surface-white rounded-3xl border border-outline-variant p-3 lg:p-6 shadow-sm flex flex-col justify-between mb-5 lg:mb-0">
            <ImgWithFallback
              src={ASSETS.loginIllustration}
              alt="Ilustração minimalista de um cachorro e um gato lado a lado"
              className="w-full h-40 lg:h-72 object-cover rounded-2xl"
            />
            <div className="hidden lg:flex flex-col gap-2 pt-5">
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                Rede colaborativa de proteção pet
              </h2>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Conecte a Coleira Inteligente PS, configure áreas seguras personalizadas e compartilhe avistamentos com vizinhos em segundos.
              </p>
            </div>
          </section>

          {/* Segmented Auth Tabs & Form */}
          <section className="lg:col-span-6 flex flex-col gap-4 flex-1 lg:bg-surface-white lg:rounded-3xl lg:border lg:border-outline-variant lg:p-7 lg:shadow-sm">
            <div
              role="tablist"
              aria-label="Modo de acesso"
              className="grid grid-cols-2 gap-1 p-1 rounded-full bg-surface-container-low border border-outline-variant"
            >
              <button
                role="tab"
                type="button"
                aria-selected={mode === 'login'}
                onClick={() => setMode('login')}
                className={`min-h-[44px] py-2.5 px-4 rounded-full font-label text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-azul-vibrante text-on-azul-vibrante'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Entrar
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={mode === 'register'}
                onClick={() => setMode('register')}
                className={`min-h-[44px] py-2.5 px-4 rounded-full font-label text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-azul-vibrante text-on-azul-vibrante'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Criar conta
              </button>
            </div>

            {mode === 'login' ? (
              <form
                onSubmit={handleLoginSubmit}
                className="pt-2 flex flex-col gap-4"
              >
                <div className="flex flex-col gap-1">
                  <h1 className="font-headline text-2xl font-bold text-on-surface">
                    Bem-vindo de volta
                  </h1>
                  <p className="font-body text-xs text-on-surface-variant">
                    Acompanhe seus pets e alertas da vizinhança.
                  </p>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    E-mail
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                    >
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="seuemail@exemplo.com"
                      inputMode="email"
                      className="w-full rounded-xl border border-outline-variant bg-surface-white pl-10 pr-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-azul-vibrante focus:ring-2 focus:ring-azul-vibrante-tint focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    Senha
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                    >
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      type={showLoginPass ? 'text' : 'password'}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Digite sua senha"
                      autoComplete="current-password"
                      className="w-full rounded-xl border border-outline-variant bg-surface-white pl-10 pr-12 py-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-azul-vibrante focus:ring-2 focus:ring-azul-vibrante-tint focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPass((v) => !v)}
                      aria-label="Mostrar ou ocultar senha"
                      className="absolute right-2 w-9 h-9 inline-flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface cursor-pointer"
                    >
                      {showLoginPass ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </label>

                <div className="flex items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-2 text-xs text-on-surface-variant cursor-pointer min-h-[40px]">
                    <input
                      type="checkbox"
                      checked={keepConnected}
                      onChange={(e) => setKeepConnected(e.target.checked)}
                      className="w-4 h-4 rounded-sm border-outline-variant text-azul-vibrante focus:ring-azul-vibrante"
                    />
                    <span>Manter conectado</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setRecoverySent(false);
                      setRecoveryOpen(true);
                    }}
                    className="font-label text-xs font-semibold text-on-azul-vibrante-tint hover:underline min-h-[40px] px-1 cursor-pointer whitespace-nowrap"
                  >
                    Esqueci minha senha
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-rosa text-on-rosa font-label text-sm font-semibold px-6 py-3.5 rounded-full shadow-sm hover:opacity-95 active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <span>Entrar</span>
                </button>
              </form>
            ) : (
              <form
                onSubmit={handleRegisterSubmit}
                className="pt-2 flex flex-col gap-3.5"
              >
                <div className="flex flex-col gap-1">
                  <h1 className="font-headline text-2xl font-bold text-on-surface">
                    Criar conta PetSync
                  </h1>
                  <p className="font-body text-xs text-on-surface-variant">
                    Conecte sua coleira inteligente e proteja seus animais.
                  </p>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    Nome completo
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                    >
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Ex.: Marina Silva"
                      autoComplete="name"
                      className="w-full rounded-xl border border-outline-variant bg-surface-white pl-10 pr-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-azul-vibrante focus:ring-2 focus:ring-azul-vibrante-tint focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    E-mail
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                    >
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="seuemail@exemplo.com"
                      inputMode="email"
                      autoComplete="email"
                      className="w-full rounded-xl border border-outline-variant bg-surface-white pl-10 pr-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-azul-vibrante focus:ring-2 focus:ring-azul-vibrante-tint focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    Telefone
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                    >
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      required
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="(11) 99999-9999"
                      inputMode="tel"
                      autoComplete="tel"
                      className="w-full rounded-xl border border-outline-variant bg-surface-white pl-10 pr-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-azul-vibrante focus:ring-2 focus:ring-azul-vibrante-tint focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    Criar senha
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                    >
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      type={showRegPass ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Mínimo 8 caracteres"
                      autoComplete="new-password"
                      className="w-full rounded-xl border border-outline-variant bg-surface-white pl-10 pr-12 py-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-azul-vibrante focus:ring-2 focus:ring-azul-vibrante-tint focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPass((v) => !v)}
                      aria-label="Mostrar ou ocultar senha"
                      className="absolute right-2 w-9 h-9 inline-flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface cursor-pointer"
                    >
                      {showRegPass ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </label>

                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-rosa text-on-rosa font-label text-sm font-semibold px-6 py-3.5 rounded-full shadow-sm hover:opacity-95 active:scale-[0.98] transition-transform cursor-pointer mt-1"
                >
                  <span>Criar minha conta</span>
                </button>
              </form>
            )}
          </section>
        </div>
      </main>

      {/* Password Recovery Sheet */}
      {recoveryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="recovery-title"
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-end lg:items-center justify-center p-0 lg:p-4"
        >
          <div className="w-full max-w-[420px] bg-surface-white rounded-t-3xl lg:rounded-3xl p-6 flex flex-col gap-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2
                id="recovery-title"
                className="font-headline text-xl font-semibold text-on-surface"
              >
                Recuperar senha
              </h2>
              <button
                type="button"
                onClick={() => setRecoveryOpen(false)}
                aria-label="Fechar"
                className="w-10 h-10 rounded-full bg-surface-container-low inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="font-body text-xs text-on-surface-variant">
              Informe seu e-mail cadastrado para enviarmos um link de redefinição.
            </p>
            <input
              type="email"
              value={recoveryEmail}
              onChange={(e) => setRecoveryEmail(e.target.value)}
              className="w-full rounded-xl border border-outline-variant bg-surface px-4 py-3 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
            />
            {recoverySent && (
              <p className="font-body text-xs text-on-success-container bg-success-container px-3.5 py-2.5 rounded-xl">
                Link de recuperação enviado! Verifique sua caixa de entrada.
              </p>
            )}
            <button
              type="button"
              onClick={() => setRecoverySent(true)}
              className="w-full min-h-[46px] bg-azul-vibrante text-on-azul-vibrante font-label text-sm font-semibold py-3 rounded-full hover:opacity-95 cursor-pointer"
            >
              Enviar link de recuperação
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
