/**
 * API Route para eliminar cuentas conectadas de Stripe Connect
 *
 * Esta ruta maneja la eliminación permanente de cuentas conectadas
 * de Stripe Connect. Una vez eliminada, la cuenta no puede ser recuperada
 * y ya no podrá procesar pagos.
 *
 * Método: DELETE
 * Parámetros: accountId (en query string)
 * Respuesta: JSON con confirmación de eliminación o mensaje de error
 *
 * Consideraciones:
 * - La eliminación es irreversible
 * - La cuenta ya no podrá recibir pagos
 * - Se pierden todos los datos asociados a la cuenta
 */

import { stripe } from '../../../lib/stripe';

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const accountId = searchParams.get('accountId');

    if (!accountId) {
      return Response.json({ error: 'Account ID is required' }, { status: 400 });
    }

    await stripe.accounts.del(accountId);

    return Response.json({
      success: true,
      message: 'Account deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting account:', error);

    return Response.json({
      error: error.message || 'Error interno del servidor',
      message: 'No se pudo eliminar la cuenta conectada'
    }, { status: 500 });
  }
}