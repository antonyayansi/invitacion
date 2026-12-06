export function buildConfirmMessage(hostFirstName: string) {
  return `Hola ${hostFirstName}, confirmo mi asistencia a tu fiesta de graduación. ¡Felicitaciones!`;
}

export function buildWhatsAppUrl(phone: string, message: string) {
  const clean = phone.replace(/\D/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
