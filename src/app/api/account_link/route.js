/**
 * API Route para crear enlaces de onboarding de cuentas conectadas
 *
 * Esta ruta genera enlaces de onboarding para que los usuarios conectados
 * completen la verificación de su cuenta en Stripe. Los enlaces incluyen
 * URLs de retorno y actualización para manejar diferentes estados del flujo.
 *
 * Método: POST
 * Body esperado: { account: "acct_xxx" }
 * Respuesta: JSON con la URL del enlace de onboarding
 *
 * Parámetros del enlace:
 * - account: ID de la cuenta conectada
 * - refresh_url: URL para regenerar el enlace si expira
 * - return_url: URL de retorno después de completar onboarding
 * - type: Tipo de enlace (account_onboarding)
 */

import { stripe } from '../../../lib/stripe';

export async function POST(request) {
  try {
    // Extraer ID de cuenta del cuerpo de la petición
    const { account } = await request.json();

    // Validar que se proporcionó un ID de cuenta
    if (!account) {
      return Response.json({
        error: 'ID de cuenta requerido',
        message: 'Debe proporcionar un ID de cuenta conectada válido'
      }, { status: 400 });
    }

    // Obtener el origen de la petición para construir URLs
    const origin = request.headers.get('origin');

    // Crear enlace de onboarding con URLs de retorno y actualización
    const accountLink = await stripe.accountLinks.create({
      account: account,
      refresh_url: `${origin}/refresh/${account}`,
      return_url: `${origin}/?step=3&account=${account}`,   // URL de retorno exitoso - redirige a página principal paso 3
      type: "account_onboarding",                   // Tipo de enlace para onboarding
    });

    // Retornar respuesta exitosa con URL del enlace
    return Response.json({
      url: accountLink.url,
      message: 'Enlace de onboarding generado exitosamente'
    });

  } catch (error) {
    // Registrar error detallado para debugging
    console.error('Error al crear enlace de cuenta en Stripe:', error);

    // Retornar respuesta de error con mensaje descriptivo
    return Response.json({
      error: error.message || 'Error interno del servidor',
      message: 'No se pudo generar el enlace de onboarding'
    }, { status: 500 });
  }
}