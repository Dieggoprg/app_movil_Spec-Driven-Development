/**
 * Pasa a minúsculas y quita acentos para comparar texto ingresado por el usuario.
 */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .trim();
}
