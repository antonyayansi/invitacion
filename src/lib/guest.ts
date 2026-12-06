/** Lee ?invitado= de la URL. Vacío = invitación genérica. */
export function readGuestFromSearch(search = ""): string {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  const raw = params.get("invitado") ?? params.get("para") ?? "";
  return raw.replace(/\+/g, " ").replace(/\s+/g, " ").trim();
}

export function guestFirstName(fullName: string): string {
  return fullName.split(" ")[0] ?? fullName;
}
