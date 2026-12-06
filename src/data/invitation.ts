export const invitation = {
  name: "Antony Elio Ayansi Huisa",
  firstName: "Antony",
  career: "Ingeniería de Sistemas e Informática",
  university: "Universidad Continental",
  year: 2026,
  dateLabel: "Jueves 17 de diciembre",
  timeLabel: "6:00 p. m.",
  /** Fecha ISO para el countdown (hora local Perú UTC-5) */
  datetime: "2026-12-17T18:00:00-05:00",
  /** Nombre del local. Si no hay, la calle va en grande. */
  venue: "Av. Huanacaure D-17",
  /** Distrito y ciudad */
  address: "San Jerónimo, Cusco 08006",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Huanacaure+D-17%2C+San+Jer%C3%B3nimo%2C+Cusco+08006",
  /** Embed para iframe */
  mapsEmbed:
    "https://www.google.com/maps?q=Av.+Huanacaure+D-17,+San+Jer%C3%B3nimo,+Cusco+08006&z=17&output=embed",
  /** WhatsApp con código de país, sin + ni espacios. Ej: "51999888777" */
  whatsapp: "51948347640",
  message:
    "Después de años de código, entregas y desvelos, llegó el día. Me encantaría celebrarlo contigo.",
  music: "/audio/musica.mp3",
} as const;
