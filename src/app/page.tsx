'use client'

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, CreditCard, AlertCircle, CheckCircle, Search, UserCheck, Zap, Trash2, ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { LabActionDialog } from "@/components/lab-action-dialog";
import { PaymentResultDialog } from "@/components/payment-result-dialog";

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [accountCreatePending, setAccountCreatePending] = useState(false);
  const [accountLinkCreatePending, setAccountLinkCreatePending] = useState(false);
  const [error, setError] = useState(false);
  const [connectedAccountId, setConnectedAccountId] = useState<string>();
  const [activeDialog, setActiveDialog] = useState<'payment' | 'verify' | 'delete' | null>(null);
  const [paymentDialog, setPaymentDialog] = useState<{ type: 'success' | 'cancel'; sessionId?: string } | null>(null);
  const [paymentSessionDetails, setPaymentSessionDetails] = useState<Record<string, any> | null>(null);
  const [paymentLoading, setPaymentLoading] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const stepParam = urlParams.get('step');
    const accountParam = urlParams.get('account');
    const paymentParam = urlParams.get('payment');
    const sessionIdParam = urlParams.get('session_id');

    if (stepParam) {
      const stepNumber = parseInt(stepParam);
      if (stepNumber >= 1 && stepNumber <= 3) {
        setCurrentStep(stepNumber);
      }
    }

    if (accountParam && !connectedAccountId) {
      setConnectedAccountId(accountParam);
    }

    if (paymentParam && sessionIdParam) {
      if (paymentParam === 'success' || paymentParam === 'cancel') {
        setPaymentDialog({ type: paymentParam, sessionId: sessionIdParam });
        setPaymentLoading(true);

        if (paymentParam === 'success') {
          fetch(`/api/checkout-session?session_id=${sessionIdParam}`)
            .then(res => res.json())
            .then(data => {
              setPaymentSessionDetails(data);
            })
            .catch(err => {
              console.error('Error al cargar detalles del pago:', err);
            })
            .finally(() => {
              setPaymentLoading(false);
            });
        } else {
          setPaymentLoading(false);
        }
      }
    }

    if (stepParam || accountParam || paymentParam) {
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
    }
  }, [connectedAccountId]);

  /**
   * Maneja la creación de una nueva cuenta conectada
   */
  const handleCreateAccount = async () => {
    setAccountCreatePending(true);
    setError(false);

    try {
      const response = await fetch("/api/account", {
        method: "POST",
      });

      const json = await response.json();

      if (json.account) {
        setConnectedAccountId(json.account);
      } else if (json.error) {
        setError(true);
      }
    } catch (err) {
      console.error('Error al crear cuenta conectada:', err);
      setError(true);
    } finally {
      setAccountCreatePending(false);
    }
  };

  /**
   * Maneja la creación del enlace de onboarding para la cuenta conectada
   */
  const handleCreateAccountLink = async () => {
    if (!connectedAccountId) return;

    setAccountLinkCreatePending(true);
    setError(false);

    try {
      const response = await fetch("/api/account_link", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          account: connectedAccountId,
        }),
      });

      const json = await response.json();

      if (json.url) {
        window.location.href = json.url;
      } else if (json.error) {
        setError(true);
      }
    } catch (err) {
      console.error('Error al crear enlace de cuenta:', err);
      setError(true);
    } finally {
      setAccountLinkCreatePending(false);
    }
  };

  const steps = [
    {
      number: 1,
      icon: UserCheck,
      gradient: 'from-blue-400 via-blue-500 to-cyan-500',
      glow: 'shadow-blue-500/50',
      title: 'Crear',
      subtitle: 'Cuenta conectada',
      completed: !!connectedAccountId
    },
    {
      number: 2,
      icon: Search,
      gradient: 'from-violet-400 via-purple-500 to-fuchsia-500',
      glow: 'shadow-purple-500/50',
      title: 'Verificar',
      subtitle: 'Validación',
      completed: currentStep > 2
    },
    {
      number: 3,
      icon: Zap,
      gradient: 'from-amber-400 via-orange-500 to-red-500',
      glow: 'shadow-orange-500/50',
      title: 'Simular',
      subtitle: 'Transacciones',
      completed: currentStep > 3
    }
  ];

  const actions = [
    {
      icon: CreditCard,
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      glowColor: 'group-hover:shadow-cyan-500/50',
      title: 'Simular Pago',
      description: 'Experimenta el flujo completo de pagos con comisiones automáticas y transferencias instantáneas.',
      action: 'payment',
      badge: 'Popular',
      badgeColor: 'bg-cyan-500'
    },
    {
      icon: Search,
      gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
      glowColor: 'group-hover:shadow-purple-500/50',
      title: 'Verificar Cuenta',
      description: 'Consulta en tiempo real el estado, balance y capacidades de cualquier cuenta conectada.',
      action: 'verify',
      badge: 'Rápido',
      badgeColor: 'bg-purple-500'
    },
    {
      icon: Trash2,
      gradient: 'from-rose-500 via-red-500 to-pink-500',
      glowColor: 'group-hover:shadow-rose-500/50',
      title: 'Eliminar Cuenta',
      description: 'Gestiona y elimina cuentas de prueba de forma segura para mantener tu entorno limpio.',
      action: 'delete',
      badge: 'Seguro',
      badgeColor: 'bg-rose-500'
    }
  ];

  const features = [
    { label: 'Integración completa', icon: '⚡' },
    { label: 'Tiempo real', icon: '🚀' },
    { label: 'Modo prueba', icon: '🔬' }
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-gray-950 via-black to-gray-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.08),rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.08),rgba(255,255,255,0))]"></div>
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-medium text-gray-400 tracking-wider uppercase">
              Stripe Connect Laboratory
            </span>
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 tracking-tight">
            <span className="bg-linear-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Laboratorio
            </span>
            <br />
            <span className="bg-linear-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Aplicación de demostración para aprender sobre Stripe Connect.
            Sigue los pasos del laboratorio para comprender el flujo completo de pagos y comisiones.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {features.map((feature, i) => (
              <div key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-sm text-gray-300 flex items-center gap-2">
                  <span>{feature.icon}</span>
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-28">
          <div className="relative px-12">
            <div className="absolute top-14 left-0 right-0 h-1 bg-white/5 rounded-full" style={{ marginLeft: '6rem', marginRight: '6rem' }}></div>
            <div
              className="absolute top-14 left-0 h-1 rounded-full bg-linear-to-r from-blue-500 via-purple-500 to-orange-500 transition-all duration-1000 ease-out shadow-lg"
              style={{
                width: `calc(${((currentStep - 1) / 2) * 100}% - ${((3 - currentStep) * 3)}rem)`,
                marginLeft: '6rem',
                boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
              }}
            ></div>

            <div className="relative flex items-start justify-between">
              {steps.map((step) => (
                <div key={step.number} className="flex flex-col items-center flex-1 relative z-10">
                  <div className="relative group">
                    <div className={`w-28 h-28 rounded-3xl flex items-center justify-center transition-all duration-700 ${step.completed || currentStep >= step.number
                      ? `bg-linear-to-br ${step.gradient} shadow-2xl ${step.glow} scale-110`
                      : 'bg-white/5 border-2 border-white/10 backdrop-blur-sm'
                      }`}>
                      {step.completed ? (
                        <CheckCircle className="w-12 h-12 text-white drop-shadow-lg" strokeWidth={2.5} />
                      ) : (
                        <step.icon className={`w-12 h-12 ${currentStep >= step.number ? 'text-white' : 'text-gray-600'
                          }`} strokeWidth={2} />
                      )}
                    </div>

                    {currentStep === step.number && !step.completed && (
                      <>
                        <div className={`absolute inset-0 rounded-3xl bg-linear-to-br ${step.gradient} animate-ping opacity-20`}></div>
                        <div className={`absolute inset-0 rounded-3xl bg-linear-to-br ${step.gradient} opacity-30 blur-xl`}></div>
                      </>
                    )}

                    {step.completed && (
                      <div className={`absolute inset-0 rounded-3xl bg-linear-to-br ${step.gradient} opacity-20 blur-2xl`}></div>
                    )}
                  </div>

                  <div className="mt-6 text-center">
                    <p className={`text-base font-bold mb-1 transition-all duration-300 ${currentStep >= step.number ? 'text-white' : 'text-gray-600'
                      }`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {step.completed ? '✓ Completado' : step.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {!connectedAccountId && (
          <div className="max-w-3xl mx-auto mb-20">
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl opacity-20 group-hover:opacity-40 blur-2xl transition-all duration-500"></div>

              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-xs font-semibold text-blue-400 tracking-wide">PASO 1 DE 3</span>
                  </div>
                  <h2 className="text-4xl font-black text-white mb-4 tracking-tight">
                    Paso 1: Crear Cuenta Conectada
                  </h2>
                  <p className="text-gray-400 leading-relaxed text-lg">
                    El primer paso del laboratorio es crear una cuenta conectada de Stripe.
                Esta cuenta representará a un vendedor o prestador de servicios en tu plataforma.
              </p>
                </div>

                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/5">
                  <h3 className="font-bold text-white mb-6 flex items-center text-lg">
                    <div className="w-7 h-7 rounded-lg bg-linear-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center text-xs mr-3 shadow-lg">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    ¿Qué sucederá al crear la cuenta?
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform">
                      <div className="w-1.5 h-1.5 rounded-full bg-linear-to-r from-blue-400 to-cyan-400 mt-2 shadow-lg shadow-blue-500/50"></div>
                      <span className="text-gray-300 text-sm leading-relaxed">Se creará una cuenta conectada en Stripe Express</span>
                    </div>
                    <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform">
                      <div className="w-1.5 h-1.5 rounded-full bg-linear-to-r from-purple-400 to-fuchsia-400 mt-2 shadow-lg shadow-purple-500/50"></div>
                      <span className="text-gray-300 text-sm leading-relaxed">La cuenta tendrá permisos para recibir pagos y transferencias</span>
                    </div>
                    <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform">
                      <div className="w-1.5 h-1.5 rounded-full bg-linear-to-r from-orange-400 to-red-400 mt-2 shadow-lg shadow-orange-500/50"></div>
                      <span className="text-gray-300 text-sm leading-relaxed">Se configurarán automáticamente los controladores de fees y losses</span>
                    </div>
                    <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform">
                      <div className="w-1.5 h-1.5 rounded-full bg-linear-to-r from-green-400 to-emerald-400 mt-2 shadow-lg shadow-green-500/50"></div>
                      <span className="text-gray-300 text-sm leading-relaxed">Obtendrás un ID único para identificar la cuenta</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={async () => {
                    await handleCreateAccount();
                    if (!error) setCurrentStep(2);
                  }}
                  disabled={accountCreatePending}
                  className="w-full py-7 text-lg font-bold bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-2xl shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300 hover:scale-105 border-0 group"
                >
                  {accountCreatePending ? (
                    <>
                      <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                      Creando cuenta conectada...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
                      Crear Cuenta
                      <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}

        {connectedAccountId && currentStep === 2 && (
          <div className="max-w-3xl mx-auto mb-20">
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-emerald-600 to-green-600 rounded-3xl opacity-20 blur-2xl"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
                <div className="text-center">
                  <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 mb-8 border border-white/10">
                    <div className="w-14 h-14 rounded-xl bg-linear-to-br from-emerald-400 to-green-500 flex items-center justify-center shadow-2xl shadow-emerald-500/50">
                      <CheckCircle className="h-8 w-8 text-white" strokeWidth={2.5} />
                    </div>
                    <div className="text-left">
                      <p className="font-black text-white text-lg">¡Cuenta conectada creada exitosamente!</p>
                      <p className="text-sm text-gray-400 font-mono tracking-tight">ID: {connectedAccountId}</p>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                    Excelente, tu cuenta está lista. Ahora puedes continuar con los siguientes pasos del laboratorio
                para verificar la cuenta y simular pagos.
              </p>

                  <Button
                    onClick={handleCreateAccountLink}
                    disabled={accountLinkCreatePending}
                    className="w-full py-7 bg-linear-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white rounded-2xl shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 hover:scale-105 font-bold text-lg group"
                  >
                    {accountLinkCreatePending ? (
                      <>
                        <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                        Generando enlace...
                      </>
                    ) : (
                      <>
                        <Search className="mr-3 h-6 w-6" />
                        Verificar Cuenta
                        <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {connectedAccountId && currentStep === 3 && (
          <div className="max-w-3xl mx-auto mb-20">
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-cyan-600 rounded-3xl opacity-20 blur-2xl"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
                <div className="text-center">
                  <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 mb-8 border border-white/10">
                    <div className="w-14 h-14 rounded-xl bg-linear-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-2xl shadow-blue-500/50">
                      <CheckCircle className="h-8 w-8 text-white" strokeWidth={2.5} />
                    </div>
                    <div className="text-left">
                      <p className="font-black text-white text-lg">¡Cuenta verificada exitosamente!</p>
                      <p className="text-sm text-gray-400 font-mono tracking-tight">ID: {connectedAccountId}</p>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                    Perfecto, tu cuenta está completamente configurada y lista para recibir pagos. Ahora puedes simular transacciones con comisiones automáticas.
                  </p>

                  <Button
                    onClick={() => setActiveDialog('payment')}
                    className="w-full py-7 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-2xl shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300 hover:scale-105 font-bold text-lg group"
                  >
                    <CreditCard className="mr-3 h-6 w-6" />
                    Simular Pago
                    <Zap className="ml-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-white mb-3">Herramientas Disponibles</h2>
            <p className="text-gray-400">Explora todas las capacidades de tu laboratorio</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {actions.map((action, index) => (
              <div key={index} className="group relative">
                <div className={`absolute -inset-0.5 bg-linear-to-r ${action.gradient} rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500`}></div>

                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 h-full flex flex-col">
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 ${action.badgeColor} text-white text-xs font-bold rounded-full`}>
                      {action.badge}
                    </span>
                  </div>

                  <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${action.gradient} flex items-center justify-center mb-6 shadow-2xl ${action.glowColor} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <action.icon className="h-8 w-8 text-white" strokeWidth={2.5} />
                  </div>

                  <h3 className="text-2xl font-black text-white mb-3">
                    {action.title}
                  </h3>

                  <p className="text-gray-400 mb-6 leading-relaxed text-sm grow">
                    {action.description}
                  </p>

                  <Button
                    onClick={() => setActiveDialog(action.action as any)}
                    className={`w-full py-6 bg-linear-to-r ${action.gradient} hover:shadow-2xl ${action.glowColor} text-white rounded-xl font-bold transition-all duration-300 hover:scale-105 border-0 group/btn`}
                  >
                    <action.icon className="mr-2 h-5 w-5" />
                    {action.action === 'payment' ? 'Simular Pago' : action.action === 'verify' ? 'Verificar' : 'Eliminar'}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <LabActionDialog
          type={activeDialog as 'payment' | 'verify' | 'delete'}
          open={!!activeDialog}
          onOpenChange={(open) => !open && setActiveDialog(null)}
          connectedAccountId={connectedAccountId}
          onAction={() => {
            if (activeDialog === 'delete') {
              setConnectedAccountId(undefined);
              setCurrentStep(1);
            }
          }}
        />

        {paymentDialog && (
          <PaymentResultDialog
            type={paymentDialog.type}
            sessionDetails={paymentSessionDetails}
            sessionId={paymentDialog.sessionId}
            loading={paymentLoading}
            asPage={false}
            onNavigate={(path: string) => {
              setPaymentDialog(null);
              setPaymentSessionDetails(null);
              if (path !== '/') {
                window.location.href = path;
              }
            }}
          />
        )}

        {error && (
          <div className="max-w-3xl mx-auto mt-12">
            <Alert className="bg-red-500/10 border border-red-500/20 backdrop-blur-xl rounded-2xl">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <AlertTitle className="text-red-400 font-bold">Error</AlertTitle>
              <AlertDescription className="text-red-300">
                Ha ocurrido un error. Por favor, inténtalo de nuevo. Si el problema persiste, contacta al soporte técnico.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </div>
    </div>
  );
}