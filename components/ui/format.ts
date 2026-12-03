// Format de date identique à l'original (toLocaleString("fr-FR")), centralisé pour l'affichage.
export function dateTime(d: Date) {
  return d.toLocaleString("fr-FR");
}
