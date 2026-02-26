'use client'

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2, CreditCard, Search, Trash2, AlertTriangle, Info, Sparkles, Zap } from "lucide-react";

interface LabActionDialogProps {
  type: 'payment' | 'verify' | 'delete';
  open: boolean;
  onOpenChange: (open: boolean) => void;
  connectedAccountId?: string;
  onAction?: () => void;
}

export function LabActionDialog({ type, open, onOpenChange, connectedAccountId, onAction }: LabActionDialogProps) {
  const [accountId, setAccountId] = useState('');
  const [amount, setAmount] = useState(10000);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (connectedAccountId) {
      setAccountId(connectedAccountId);
    }
  }, [connectedAccountId]);

  const config = {
    payment: {
      title: "Simular Pago",
      description: "Crea una sesión de pago con Stripe Checkout para experimentar con transacciones y comisiones.",
      icon: CreditCard,
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      iconBg: "from-blue-500 to-cyan-500",
      glowColor: "shadow-cyan-500/50",
      buttonText: "Iniciar Simulación",
      fields: ['accountId', 'amount'],
    },
    verify: {
      title: "Verificar Cuenta",
      description: "Ingresa el ID de una cuenta conectada para verificar su estado y redirigirte al proceso de verificación de Stripe.",
      icon: Search,
      gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
      iconBg: "from-purple-500 to-fuchsia-500",
      glowColor: "shadow-purple-500/50",
      buttonText: "Ir a Verificación",
      fields: ['accountId'],
    },
    delete: {
      title: "Eliminar Cuenta",
      description: "Elimina permanentemente una cuenta conectada de Stripe. Esta acción no se puede deshacer.",
      icon: Trash2,
      gradient: "from-rose-500 via-red-500 to-pink-500",
      iconBg: "from-rose-500 to-red-500",
      glowColor: "shadow-rose-500/50",
      buttonText: "Eliminar Permanentemente",
      fields: ['accountId'],
    }
  };

  const currentConfig = config[type];
  const IconComponent = currentConfig?.icon;

  if (!currentConfig) return null;

  /**
   * Maneja la ejecución de la acción correspondiente
   */
  const handleAction = async () => {
    if (!accountId.trim()) {
      alert('Por favor ingresa un ID de cuenta válido');
      return;
    }

    if (type === 'payment' && amount <= 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    if (type === 'delete') {
      if (!confirm(`¿Estás seguro de que deseas eliminar la cuenta ${accountId}? Esta acción no se puede deshacer.`)) {
        return;
      }
    }

    setLoading(true);

    try {
      if (type === 'payment') {
        const response = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: amount,
            currency: 'mxn',
            connectedAccountId: accountId,
            applicationFeeAmount: 1500,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Error al crear sesión de pago');
        }

        window.location.href = data.url;
      } else if (type === 'verify') {
        const response = await fetch("/api/account_link", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ account: accountId }),
        });

        const json = await response.json();

        if (json.url) {
          window.location.href = json.url;
        } else {
          alert('Error al crear enlace de verificación');
        }
      } else if (type === 'delete') {
        const response = await fetch(`/api/delete-account?accountId=${accountId}`, {
          method: 'DELETE',
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Error al eliminar cuenta');
        }

        alert('Cuenta eliminada exitosamente');

        if (accountId === connectedAccountId) {
          onAction?.();
        }

        setAccountId('');
        onOpenChange(false);
      }
    } catch (err) {
      console.error(`Error en acción ${type}:`, err);
      alert(`Error al ${type === 'payment' ? 'crear sesión de pago' : type === 'verify' ? 'crear enlace de verificación' : 'eliminar cuenta'}`);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Renderiza información adicional según el tipo
   */
  const renderAdditionalInfo = () => {
    if (type === 'payment') {
      return (
        <div className="space-y-4">
          <div className="bg-linear-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-2">¿Qué sucederá?</h4>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-0.5">→</span>
                    <span>Se creará una sesión de Stripe Checkout</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-0.5">→</span>
                    <span>Serás redirigido para completar el pago simulado</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 mt-0.5">→</span>
                    <span>Se aplicará automáticamente la comisión del 15%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-0.5">→</span>
                    <span>Los fondos restantes se transferirán a la cuenta conectada</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-200">
                <strong className="text-amber-300">Nota:</strong> Este es un pago de prueba. No se realizará ningún cargo real.
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (type === 'verify') {
      return (
        <div className="space-y-4">
          <div className="bg-linear-to-br from-purple-500/10 to-fuchsia-500/10 border border-purple-500/20 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-purple-500 to-fuchsia-500 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-2">Proceso de Verificación</h4>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5">→</span>
                    <span>Serás redirigido al portal de onboarding de Stripe</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-fuchsia-400 mt-0.5">→</span>
                    <span>Podrás completar la verificación de tu cuenta conectada</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5">→</span>
                    <span>Proporciona la información requerida por Stripe</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-fuchsia-400 mt-0.5">→</span>
                    <span>Una vez completado, podrás recibir pagos</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-amber-300 mb-1">Importante</h4>
                <p className="text-sm text-amber-200">
                  La verificación es un proceso requerido por Stripe para activar pagos. Debes completar toda la información solicitada.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    }

    if (type === 'delete') {
      return (
        <div className="space-y-4">
          <div className="bg-linear-to-br from-red-500/10 to-rose-500/10 border border-red-500/20 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-red-500 to-rose-500 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-2">⚠️ Acción Irreversible</h4>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">→</span>
                    <span>La cuenta será eliminada permanentemente</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 mt-0.5">→</span>
                    <span>No se podrán recuperar los datos asociados</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">→</span>
                    <span>Los pagos futuros fallarán</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 mt-0.5">→</span>
                    <span>Esta acción no se puede deshacer</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-amber-300 mb-1">Consideraciones</h4>
                <p className="text-sm text-amber-200">
                  Solo elimina cuentas que ya no necesites. Si eliminas la cuenta del laboratorio actual, tendrás que crear una nueva.
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-linear-to-br backdrop-blur-sm from-gray-950 to-blue border border-black text-white">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-2">
            <div className={`w-20 h-12 rounded-xl bg-linear-to-br ${currentConfig.iconBg} flex items-center justify-center shadow-2xl ${currentConfig.glowColor}`}>
              <IconComponent className="h-6 w-6 text-white" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-black text-white">
                {currentConfig.title}
              </DialogTitle>
              <DialogDescription className="text-gray-400 mt-1">
                {currentConfig.description}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          <div className="space-y-4">
            {currentConfig.fields.includes('accountId') && (
              <div className="space-y-3">
                <Label htmlFor={`${type}AccountId`} className="text-sm font-bold text-gray-200">
                  ID de Cuenta Conectada
                </Label>
                {connectedAccountId ? (
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3">
                    <p className="text-gray-300 font-mono text-sm">{connectedAccountId}</p>
                  </div>
                ) : (
                  <Input
                    id={`${type}AccountId`}
                    placeholder="acct_xxxxx"
                    value={accountId}
                    onChange={(e) => setAccountId(e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-white/20 focus:ring-white/20 rounded-xl"
                    disabled={loading}
                  />
                )}
              </div>
            )}

            {currentConfig.fields.includes('amount') && (
              <div className="space-y-3">
                <Label htmlFor={`${type}Amount`} className="text-sm font-bold text-gray-200">
                  Monto a Pagar
                </Label>
                <Input
                  id={`${type}Amount`}
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-white/20 focus:ring-white/20 rounded-xl"
                  min="1"
                  disabled={loading}
                />
                <div className="flex items-center justify-between bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-xs text-gray-400">Total a pagar</p>
                    <p className="text-lg font-bold text-white">${(amount / 100).toFixed(2)} MXN</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Comisión</p>
                    <p className="text-sm font-semibold text-cyan-400">$15.00 MXN</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {renderAdditionalInfo()}

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 border-white/10 hover:bg-white/5 text-gray-300 rounded-xl"
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button
              onClick={handleAction}
              className={`flex-1 bg-linear-to-r ${currentConfig.gradient} hover:opacity-90 text-white rounded-xl shadow-2xl ${currentConfig.glowColor} font-bold`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {type === 'payment' ? 'Creando...' : type === 'verify' ? 'Redirigiendo...' : 'Eliminando...'}
                </>
              ) : (
                <>
                  <IconComponent className="mr-2 h-4 w-4" />
                  {currentConfig.buttonText}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}