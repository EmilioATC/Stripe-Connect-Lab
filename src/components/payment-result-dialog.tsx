/**
 * Componente reutilizable para mostrar resultados de pagos
 *
 * Este componente muestra los resultados de transacciones de pago (éxito o cancelación)
 * de manera consistente en toda la aplicación. Puede ser usado tanto como página
 * independiente como en un diálogo modal dentro de otras páginas.
 *
 * Funcionalidades principales:
 * - Mostrar resultados de pago exitoso con detalles de transacción
 * - Mostrar mensajes de pago cancelado
 * - Navegación integrada a otras secciones
 * - Diseño responsivo y accesible
 *
 * Props:
 * - type: Tipo de resultado ('success' | 'cancel')
 * - sessionDetails: Detalles de la sesión de pago (solo para success)
 * - sessionId: ID de la sesión de Stripe
 * - onNavigate: Función para manejar navegación
 * - asPage: Si se renderiza como página completa o como componente
 */

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Loader2, CreditCard, ArrowLeft, Home, AlertCircle } from "lucide-react";

interface PaymentResultDialogProps {
  type: 'success' | 'cancel';
  sessionDetails?: Record<string, any> | null;
  sessionId?: string;
  loading?: boolean;
  error?: string;
  onNavigate?: (path: string) => void;
  asPage?: boolean;
}

export function PaymentResultDialog({
  type,
  sessionDetails,
  sessionId,
  loading = false,
  error,
  onNavigate,
  asPage = true
}: PaymentResultDialogProps) {
  const handleNavigate = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
  };

  const content = (
    <Card className={asPage ? "w-full max-w-lg shadow-xl border border-gray-200" : "w-full"}>
      <CardHeader className="text-center pb-6">
        <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 ${
          type === 'success'
            ? 'bg-green-100 border-green-200'
            : 'bg-red-100 border-red-200'
        }`}>
          {type === 'success' ? (
            <CheckCircle className="h-8 w-8 text-green-600" />
          ) : (
            <XCircle className="h-8 w-8 text-red-600" />
          )}
        </div>
        <CardTitle className={`text-3xl font-bold ${
          type === 'success' ? 'text-slate-900' : 'text-slate-900'
        }`}>
          {type === 'success' ? '¡Pago Exitoso!' : 'Pago Cancelado'}
        </CardTitle>
        <CardDescription className="text-lg text-slate-600">
          {type === 'success'
            ? 'Tu pago ha sido procesado correctamente'
            : 'Tu pago no se ha completado'
          }
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Estado de carga */}
        {loading && (
          <div className="flex items-center justify-center space-x-3 text-green-600 bg-green-50 border border-green-200 rounded-lg p-4">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-lg">Cargando detalles del pago...</span>
          </div>
        )}

        {/* Mensaje de error */}
        {error && (
          <Alert variant="destructive" className="border-red-200 bg-red-50">
            <AlertCircle className="h-5 w-5" />
            <AlertTitle className="text-red-800">Error</AlertTitle>
            <AlertDescription className="text-red-700">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Contenido específico por tipo */}
        {type === 'success' && !loading && !error && sessionDetails && (
          <div className="space-y-4">
            {/* Información de la transacción */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <CreditCard className="h-5 w-5 text-slate-600" />
                <span className="text-lg font-semibold text-slate-800">Detalles del Pago</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <p className="text-slate-500 font-medium">Monto Pagado</p>
                  <p className="text-xl font-bold text-slate-900">
                    ${(sessionDetails.amount_total / 100).toFixed(2)} {sessionDetails.currency?.toUpperCase()}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-500 font-medium">Estado</p>
                  <p className="text-lg font-semibold text-green-600">Completado</p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-500 font-medium">ID de Sesión</p>
                  <p className="font-mono text-xs bg-slate-200 px-2 py-1 rounded">
                    {sessionId?.slice(0, 20)}...
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-500 font-medium">ID de Pago</p>
                  <p className="font-mono text-xs bg-slate-200 px-2 py-1 rounded">
                    {sessionDetails.payment_intent?.slice(0, 20)}...
                  </p>
                </div>
              </div>
            </div>

            {/* Confirmación de transferencia */}
            <Alert className="border-blue-200 bg-blue-50">
              <CheckCircle className="h-5 w-5 text-blue-600" />
              <AlertTitle className="text-blue-800">Transferencia Procesada</AlertTitle>
              <AlertDescription className="text-blue-700">
                El pago ha sido transferido automáticamente a la cuenta conectada
                después de deducir la comisión de la plataforma.
                Puedes ver los detalles en tu Dashboard de Stripe.
              </AlertDescription>
            </Alert>
          </div>
        )}

        {type === 'cancel' && (
          <Alert variant="destructive" className="border-red-200 bg-red-50">
            <XCircle className="h-5 w-5" />
            <AlertTitle className="text-red-800">Pago Cancelado</AlertTitle>
            <AlertDescription className="text-red-700">
              Has cancelado el proceso de pago. No se ha realizado ningún cargo a tu método de pago.
              Puedes intentar nuevamente cuando lo desees.
            </AlertDescription>
          </Alert>
        )}

        {/* Botones de navegación */}
        <div className="flex space-x-4">
          <Button
            onClick={() => handleNavigate('/payments')}
            variant="outline"
            className="flex-1 h-12 border-slate-300 hover:bg-slate-50"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {type === 'success' ? 'Hacer Otro Pago' : 'Intentar de Nuevo'}
          </Button>
          <Button
            onClick={() => handleNavigate('/')}
            className="flex-1 h-12 bg-slate-900 hover:bg-slate-800 text-white"
          >
            <Home className="mr-2 h-4 w-4" />
            Ir al Inicio
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  if (asPage) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        {content}
      </div>
    );
  }

  return content;
}