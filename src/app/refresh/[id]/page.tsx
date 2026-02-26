/**
 * Página de verificación automática de cuentas conectadas
 *
 * Esta página se muestra cuando un usuario es redirigido para verificar
 * una cuenta conectada de Stripe Connect. Maneja automáticamente la creación
 * del enlace de onboarding y redirige al portal de Stripe.
 *
 * Funcionalidades principales:
 * - Creación automática de enlaces de verificación
 * - Estados de carga y confirmación visual
 * - Redirección automática al portal de Stripe
 * - Manejo de errores con opción de reintento
 * - Diseño responsivo y accesible
 *
 * Estados del componente:
 * - accountLinkCreatePending: Indica si se está creando el enlace
 * - error: Mensaje de error si falla la creación
 * - completed: Confirma que el enlace fue creado exitosamente
 */

'use client'

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertCircle, RefreshCw, Sparkles, ArrowRight, CheckCircle } from "lucide-react";

export default function Refresh() {
  const params = useParams();
  const connectedAccountId = params.id as string;
  const [accountLinkCreatePending, setAccountLinkCreatePending] = useState(false);
  const [error, setError] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (connectedAccountId && !completed) {
      handleCreateAccountLink();
    }
  }, [connectedAccountId, completed]);

  const handleCreateAccountLink = async () => {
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
        setCompleted(true);
        setTimeout(() => {
          window.location.href = json.url;
        }, 1500);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error('Error al crear enlace de verificación:', err);
      setError(true);
    } finally {
      setAccountLinkCreatePending(false);
    }
  };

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
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-medium text-gray-400 tracking-wider uppercase">
              Stripe Connect Laboratory
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
            <span className="bg-linear-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Verificación
            </span>
            <br />
            <span className="bg-linear-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Automática
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Estamos configurando el proceso de verificación para tu cuenta conectada.
            Serás redirigido automáticamente al portal de Stripe.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-purple-600 via-fuchsia-600 to-pink-600 rounded-3xl opacity-20 group-hover:opacity-40 blur-2xl transition-all duration-500"></div>

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
              <div className="text-center">
                {completed ? (
                  <>
                    <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 mb-8 border border-white/10">
                      <div className="w-14 h-14 rounded-xl bg-linear-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-2xl shadow-green-500/50">
                        <CheckCircle className="h-8 w-8 text-white" strokeWidth={2.5} />
                      </div>
                      <div className="text-left">
                        <p className="font-black text-white text-lg">¡Enlace generado exitosamente!</p>
                        <p className="text-sm text-gray-400 font-mono tracking-tight">Redirigiendo...</p>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                      Perfecto, el enlace de verificación ha sido creado. Te estamos redirigiendo al portal de Stripe para completar la configuración de tu cuenta.
                    </p>

                    <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Redirigiendo automáticamente en unos segundos...
                    </div>
                  </>
                ) : accountLinkCreatePending ? (
                  <>
                    <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 mb-8 border border-white/10">
                      <div className="w-14 h-14 rounded-xl bg-linear-to-br from-purple-500 to-fuchsia-500 flex items-center justify-center shadow-2xl shadow-purple-500/50">
                        <RefreshCw className="h-8 w-8 text-white animate-spin" strokeWidth={2} />
                      </div>
                      <div className="text-left">
                        <p className="font-black text-white text-lg">Generando enlace de verificación</p>
                        <p className="text-sm text-gray-400 font-mono tracking-tight">ID: {connectedAccountId}</p>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                      Estamos creando el enlace de onboarding para tu cuenta conectada. Este proceso puede tomar unos segundos.
                    </p>

                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/5">
                      <div className="flex items-center justify-center gap-3">
                        <Loader2 className="h-5 w-5 animate-spin text-purple-400" />
                        <span className="text-sm text-gray-300">Conectando con Stripe...</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 mb-8 border border-white/10">
                      <div className="w-14 h-14 rounded-xl bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-2xl shadow-blue-500/50">
                        <AlertCircle className="h-8 w-8 text-white" strokeWidth={2} />
                      </div>
                      <div className="text-left">
                        <p className="font-black text-white text-lg">Preparando verificación</p>
                        <p className="text-sm text-gray-400 font-mono tracking-tight">ID: {connectedAccountId}</p>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                      Tu cuenta conectada está lista para ser verificada. Haz clic en el botón para iniciar el proceso de verificación con Stripe.
                    </p>

                    <Button
                      onClick={handleCreateAccountLink}
                      disabled={accountLinkCreatePending}
                      className="w-full py-7 text-lg font-bold bg-linear-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white rounded-2xl shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 hover:scale-105 border-0 group"
                    >
                      <RefreshCw className="mr-3 h-6 w-6 group-hover:rotate-180 transition-transform duration-500" />
                      Iniciar Verificación
                      <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-8">
              <Alert className="bg-red-500/10 border border-red-500/20 backdrop-blur-xl rounded-2xl">
                <AlertCircle className="h-5 w-5 text-red-400" />
                <AlertTitle className="text-red-400 font-bold">Error</AlertTitle>
                <AlertDescription className="text-red-300">
                  Ha ocurrido un error al generar el enlace de verificación. Por favor, inténtalo de nuevo o contacta al soporte técnico.
                </AlertDescription>
              </Alert>

              <Button
                onClick={handleCreateAccountLink}
                disabled={accountLinkCreatePending}
                className="w-full mt-6 py-4 bg-linear-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white rounded-xl shadow-2xl shadow-red-500/50 hover:shadow-red-500/70 transition-all duration-300 font-bold group"
              >
                {accountLinkCreatePending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Reintentando...
                  </>
                ) : (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 group-hover:rotate-180 transition-transform duration-500" />
                    Reintentar
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}