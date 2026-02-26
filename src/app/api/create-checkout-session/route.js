/**
 * API Route para crear sesiones de Stripe Checkout con comisiones
 *
 * Esta ruta crea sesiones de pago de Stripe Checkout que incluyen comisiones
 * de plataforma y transferencias automáticas a cuentas conectadas. Es ideal
 * para procesar pagos marketplace con división automática de fondos.
 *
 * Método: POST
 * Body esperado: { amount, currency, connectedAccountId, applicationFeeAmount }
 * Respuesta: JSON con ID de sesión y URL de checkout
 *
 * Parámetros:
 * - amount: Monto del pago en centavos
 * - currency: Moneda del pago (ej: 'mxn', 'usd')
 * - connectedAccountId: ID de la cuenta conectada que recibirá el pago
 * - applicationFeeAmount: Comisión de la plataforma en centavos
 *
 * Flujo de pago:
 * 1. Usuario paga el monto total
 * 2. Stripe retiene la comisión de plataforma
 * 3. Resto se transfiere automáticamente a la cuenta conectada
 */

import { stripe } from '../../../lib/stripe';

export async function POST(request) {
  try {
    const { amount, currency, connectedAccountId, applicationFeeAmount } = await request.json();

    if (!amount || !connectedAccountId) {
      return Response.json({
        error: 'Parámetros requeridos faltantes',
        message: 'Se requieren amount y connectedAccountId'
      }, { status: 400 });
    }

    const origin = request.headers.get('origin');

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency || 'mxn', // Moneda por defecto MXN
            product_data: {
              name: 'Pago de Servicio',
              description: 'Pago procesado a través de la plataforma Rocket Rides',
            },
            unit_amount: amount, // Monto en centavos
          },
          quantity: 1, // Una unidad del producto
        },
      ],
      mode: 'payment', // Modo de pago único
      success_url: `${origin}/payments/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payments/cancel`,
      payment_intent_data: {
        application_fee_amount: applicationFeeAmount, // Comisión retenida por plataforma
        transfer_data: {
          destination: connectedAccountId, // Cuenta que recibe el pago neto
        },
      },
    });

    return Response.json({
      sessionId: session.id,
      url: session.url,
      message: 'Sesión de checkout creada exitosamente'
    });

  } catch (error) {
    console.error('Error al crear sesión de checkout en Stripe:', error);

    return Response.json({
      error: error.message || 'Error interno del servidor',
      message: 'No se pudo crear la sesión de pago'
    }, { status: 500 });
  }
}