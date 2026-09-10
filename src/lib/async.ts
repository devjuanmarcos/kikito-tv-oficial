/**
 * Helpers assíncronos. Adaptado de cuicui.day (`utils/sleep`, `utils/catch-error`) — MIT.
 */

/** Pausa a execução por `ms` milissegundos (aceita `500` ou `"500ms"`). */
export function sleep(ms: number | `${number}ms`): Promise<void> {
  const duration = typeof ms === "string" ? Number.parseInt(ms, 10) : ms;
  return new Promise((resolve) => setTimeout(resolve, duration));
}

/**
 * Resolve uma promise num tuple `[erro, dado]` no estilo Go, pra dispensar
 * `try/catch`. Em caso de sucesso: `[undefined, dado]`. Em caso de erro: `[erro]`.
 */
export async function catchError<T>(promise: Promise<T>): Promise<[undefined, T] | [Error]> {
  try {
    const data = await promise;
    return [undefined, data];
  } catch (error) {
    return [error instanceof Error ? error : new Error(String(error))];
  }
}
