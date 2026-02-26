/**
 * API Route para crear cuentas conectadas de Stripe Connect
 *
 * Esta ruta maneja la creación de cuentas conectadas de tipo "express"
 * para Stripe Connect. Configura automáticamente el controlador para
 * que la plataforma maneje las tarifas y pérdidas.
 *
 * Método: POST
 * Respuesta: JSON con el ID de la cuenta creada o mensaje de error
 *
 * Configuración de la cuenta:
 * - Tipo: Express (cuenta simplificada)
 * - Controlador de plataforma: Maneja tarifas y dashboard
 * - Pago de tarifas: A cargo de la aplicación (plataforma)
 * - Pago de pérdidas: A cargo de la aplicación (plataforma)
 */

import { stripe } from '../../../lib/stripe';

export async function POST(request) {
  try {
    // Crear cuenta conectada con configuración de controlador
    const account = await stripe.accounts.create({
      controller: {
        stripe_dashboard: {
          type: "express", // Tipo de cuenta simplificada
        },
        fees: {
          payer: "application" // La plataforma paga las tarifas de Stripe
        },
        losses: {
          payments: "application" // La plataforma asume pérdidas por contracargos
        },
      },
    });

    // Retornar respuesta exitosa con ID de la cuenta
    return Response.json({
      account: account.id,
      message: 'Cuenta conectada creada exitosamente'
    });

  } catch (error) {
    // Registrar error en consola para debugging
    console.error('Error al crear cuenta conectada en Stripe:', error);

    // Retornar respuesta de error con mensaje descriptivo
    return Response.json({
      error: error.message || 'Error interno del servidor',
      message: 'No se pudo crear la cuenta conectada'
    }, { status: 500 });
  }
}
