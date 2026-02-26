/**
 * Página de confirmación de pago exitoso
 *
 * Esta página se muestra cuando un usuario completa exitosamente un pago
 * a través de Stripe Checkout. Muestra los detalles de la transacción y
 * confirma que los fondos han sido transferidos correctamente.
 *
 * Funcionalidades principales:
 * - Recuperación de detalles de la sesión de pago
 * - Visualización de información de la transacción
 * - Confirmación de transferencia automática
 * - Navegación a otras secciones de la aplicación
 *
 * Estados del componente:
 * - sessionDetails: Detalles de la sesión de Stripe obtenidos de la API
 * - loading: Indica si se están cargando los detalles
 * - error: Mensaje de error si falla la carga de datos
 */

'use client'

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle, Loader2, CreditCard, ArrowLeft, Home, Sparkles, ArrowRight, TrendingUp, Zap } from "lucide-react";

export default function PaymentSuccess() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [sessionDetails, setSessionDetails] = useState<Record<string, any> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Efecto que se ejecuta al montar el componente
   *
   * Recupera los detalles de la sesión de pago desde la API de Stripe
   * para mostrar información completa de la transacción al usuario.
   */
  useEffect(() => {
    if (sessionId) {
      fetch(`/api/checkout-session?session_id=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          setSessionDetails(data);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error al cargar detalles del pago:', err);
          setError('Error al cargar los detalles del pago');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-gray-950 via-black to-gray-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.08),rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.08),rgba(255,255,255,0))]"></div>
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 text-green-400" />
            <span className="text-xs font-medium text-gray-400 tracking-wider uppercase">
              Stripe Connect Laboratory
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
            <span className="bg-linear-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Pago
            </span>
            <br />
            <span className="bg-linear-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Exitoso
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            ¡Excelente! Tu pago ha sido procesado correctamente.
            Los fondos han sido transferidos automáticamente a la cuenta conectada.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-green-600 via-emerald-600 to-teal-600 rounded-3xl opacity-20 group-hover:opacity-40 blur-2xl transition-all duration-500"></div>

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 mb-8 border border-white/10">
                  <div className="w-16 h-16 rounded-xl bg-linear-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-2xl shadow-green-500/50">
                    <CheckCircle className="h-10 w-10 text-white" strokeWidth={2.5} />
                  </div>
                  <div className="text-left">
                    <p className="font-black text-white text-xl">¡Pago Completado!</p>
                    <p className="text-sm text-gray-400">Transacción procesada exitosamente</p>
                  </div>
                </div>
              </div>

              {loading && (
                <div className="flex items-center justify-center space-x-3 text-green-400 bg-green-500/10 border border-green-500/20 rounded-2xl p-6 mb-6 backdrop-blur-sm">
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span className="text-lg font-medium">Cargando detalles del pago...</span>
                </div>
              )}

              {error && (
                <Alert className="bg-red-500/10 border border-red-500/20 backdrop-blur-xl rounded-2xl mb-6">
                  <AlertDescription className="text-red-300">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {sessionDetails && (
                <div className="space-y-6">
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/5">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-linear-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
                        <CreditCard className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-xl font-bold text-white">Detalles del Pago</span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                          <p className="text-sm text-gray-400 font-medium mb-1">Monto Pagado</p>
                          <p className="text-2xl font-black text-white">
                            ${(sessionDetails.amount_total / 100).toFixed(2)} {sessionDetails.currency?.toUpperCase()}
                          </p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                          <p className="text-sm text-gray-400 font-medium mb-1">Estado</p>
                          <p className="text-lg font-bold text-green-400">Completado ✓</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                          <p className="text-sm text-gray-400 font-medium mb-1">ID de Sesión</p>
                          <p className="font-mono text-sm bg-black/30 px-3 py-2 rounded-lg text-gray-300 border border-white/10">
                            {sessionId?.slice(0, 24)}...
                          </p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                          <p className="text-sm text-gray-400 font-medium mb-1">ID de Pago</p>
                          <p className="font-mono text-sm bg-black/30 px-3 py-2 rounded-lg text-gray-300 border border-white/10">
                            {sessionDetails.payment_intent?.slice(0, 24)}...
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Alert className="bg-blue-500/10 border border-blue-500/20 backdrop-blur-xl rounded-2xl">
                    <TrendingUp className="h-5 w-5 text-blue-400" />
                    <AlertTitle className="text-blue-400 font-bold">Transferencia Procesada</AlertTitle>
                    <AlertDescription className="text-blue-300">
                      El pago ha sido transferido automáticamente a la cuenta conectada
                      después de deducir la comisión de la plataforma.
                      Puedes ver los detalles en tu Dashboard de Stripe.
                    </AlertDescription>
                  </Alert>

                  <div className="bg-linear-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-6 backdrop-blur-sm">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-linear-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg shrink-0">
                        <Zap className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-2">¿Qué sucedió con tu pago?</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                            Se procesó el pago completo a través de Stripe Checkout
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                            Se aplicó automáticamente la comisión del 15% a la plataforma
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                            Los fondos restantes se transfirieron a la cuenta conectada
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            Ambas partes recibieron sus respectivos montos
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <Button
                  onClick={() => window.location.href = '/'}
                  className="flex-1 py-6 text-lg font-bold bg-linear-to-r from-slate-600 to-gray-600 hover:from-slate-500 hover:to-gray-500 text-white rounded-2xl shadow-2xl shadow-slate-500/50 hover:shadow-slate-500/70 transition-all duration-300 hover:scale-105 border-0 group"
                >
                  <Home className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
                  Ir al Inicio
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </Button>

                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}