/**
 * Página de cancelación de pago
 *
 * Esta página se muestra cuando un usuario cancela el proceso de pago
 * en Stripe Checkout. Proporciona información clara sobre lo que sucedió
 * y opciones para continuar.
 *
 * Funcionalidades principales:
 * - Información clara sobre la cancelación
 * - Explicación de que no se realizó ningún cargo
 * - Opciones para reintentar el pago o volver al inicio
 * - Diseño responsivo y accesible
 */

'use client'

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { XCircle, ArrowLeft, RefreshCw, Home, Sparkles, ArrowRight, Shield, CheckCircle } from "lucide-react";

export default function PaymentCancel() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-gray-950 via-black to-gray-950">
        <div className="absolute inset-0 bg-[radial-linear(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-[radial-linear(circle_at_80%_20%,rgba(59,130,246,0.08),rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-[radial-linear(circle_at_20%_80%,rgba(168,85,247,0.08),rgba(255,255,255,0))]"></div>
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-xs font-medium text-gray-400 tracking-wider uppercase">
              Stripe Connect Laboratory
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
            <span className="bg-linear-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Pago
            </span>
            <br />
            <span className="bg-linear-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
              Cancelado
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            No te preocupes, tu pago no fue procesado.
            Puedes intentarlo nuevamente cuando estés listo.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-orange-600 via-red-600 to-pink-600 rounded-3xl opacity-20 group-hover:opacity-40 blur-2xl transition-all duration-500"></div>

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 mb-8 border border-white/10">
                  <div className="w-16 h-16 rounded-xl bg-linear-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-2xl shadow-orange-500/50">
                    <XCircle className="h-10 w-10 text-white" strokeWidth={2.5} />
                  </div>
                  <div className="text-left">
                    <p className="font-black text-white text-xl">Pago No Completado</p>
                    <p className="text-sm text-gray-400">Cancelaste el proceso de pago</p>
                  </div>
                </div>
              </div>
              <Alert className="bg-orange-500/10 border border-orange-500/20 backdrop-blur-xl rounded-2xl mb-8">
                <XCircle className="h-5 w-5 text-orange-400" />
                <AlertTitle className="text-orange-400 font-bold">Pago Cancelado</AlertTitle>
                <AlertDescription className="text-orange-300">
                  Cancelaste el proceso de pago. No se realizó ningún cargo a tu método de pago.
                  Puedes intentarlo nuevamente cuando estés listo.
                </AlertDescription>
              </Alert>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/5">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white">¿Qué sucede ahora?</span>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-xl backdrop-blur-sm">
                      <CheckCircle className="h-4 w-4 text-green-400 shrink-0" />
                      <span className="text-sm text-green-300">No se procesó ningún pago</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-xl backdrop-blur-sm">
                      <CheckCircle className="h-4 w-4 text-green-400 shrink-0" />
                      <span className="text-sm text-green-300">Tu método de pago no fue cargado</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl backdrop-blur-sm">
                      <CheckCircle className="h-4 w-4 text-blue-400 shrink-0" />
                      <span className="text-sm text-blue-300">Puedes regresar para intentar el pago nuevamente</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl backdrop-blur-sm">
                      <CheckCircle className="h-4 w-4 text-purple-400 shrink-0" />
                      <span className="text-sm text-purple-300">Tus datos de sesión permanecen seguros</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                
                <Button
                  onClick={() => window.location.href = '/'}
                  variant="outline"
                  className="flex-1 py-6 text-lg font-bold border-white/10 hover:bg-white/5 text-gray-300 rounded-2xl backdrop-blur-sm group"
                >
                  <Home className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
                  Ir al Inicio
                </Button>
              </div>
              <div className="bg-linear-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg shrink-0">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2">¿Necesitas ayuda?</h3>
                    <p className="text-sm text-gray-300">
                      Si experimentaste algún problema durante el proceso de pago, contacta a nuestro equipo de soporte técnico.
                      Estamos aquí para ayudarte.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}