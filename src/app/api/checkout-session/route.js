/**
 * API Route para recuperar detalles de sesiones de Stripe Checkout
 *
 * Esta ruta permite obtener información detallada de una sesión de checkout
 * completada, incluyendo datos de pago, estado y referencias relacionadas.
 * Se utiliza principalmente en páginas de confirmación de pago.
 *
 * Método: GET
 * Query parameter: session_id (ID de la sesión de checkout)
 * Respuesta: JSON con detalles completos de la sesión
 *
 * Información retornada:
 * - ID de la sesión
 * - Monto total y moneda
 * - Estado del pago
 * - ID del Payment Intent asociado
 * - Email del cliente (si disponible)
 * - Fecha de creación
 *
 * Expansiones realizadas:
 * - payment_intent: Detalles del intento de pago
 * - payment_intent.charges: Información de los cargos realizados
 */

import { stripe } from '../../../lib/stripe';

export async function GET(request) {
  // Extraer parámetros de consulta de la URL
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get('session_id');

  // Validar que se proporcionó un ID de sesión
  if (!sessionId) {
    return Response.json({
      error: 'ID de sesión requerido',
      message: 'Debe proporcionar un session_id válido en los parámetros de consulta'
    }, { status: 400 });
  }

  try {
    // Recuperar sesión de checkout con expansiones para obtener más detalles
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ['payment_intent', 'payment_intent.charges'] // Expandir datos relacionados
    });

    // Retornar respuesta con información relevante de la sesión
    return Response.json({
      id: session.id,
      amount_total: session.amount_total,           // Monto total en centavos
      currency: session.currency,                   // Moneda del pago
      payment_status: session.payment_status,       // Estado del pago
      payment_intent: session.payment_intent?.id,   // ID del Payment Intent
      customer_email: session.customer_details?.email, // Email del cliente
      created: session.created,                     // Timestamp de creación
      message: 'Detalles de sesión recuperados exitosamente'
    });

  } catch (error) {
    // Registrar error para debugging
    console.error('Error al recuperar sesión de checkout:', error);

    // Retornar respuesta de error
    return Response.json({
      error: error.message || 'Error interno del servidor',
      message: 'No se pudieron recuperar los detalles de la sesión'
    }, { status: 500 });
  }
}