/**
 * Erro normalizado com `statusCode`/`statusMessage`, no estilo do `createError`
 * do Nuxt/h3. Adaptado de cuicui.day (`utils/create-error`) — MIT.
 */

export interface CreateErrorOptions {
  statusCode?: number;
  statusMessage?: string;
  message?: string;
  fatal?: boolean;
  data?: unknown;
  cause?: unknown;
  stack?: string;
}

export type CreateErrorInput = string | (CreateErrorOptions & Record<string, unknown>);

/** `Error` com metadados de status HTTP. */
export class NormalizedError extends Error {
  statusCode: number;
  statusMessage?: string;
  fatal?: boolean;
  data?: unknown;

  constructor(opts: CreateErrorOptions) {
    super(opts.message || "An unexpected error occurred");
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = "NormalizedError";
    this.statusCode = opts.statusCode ?? 500;
    this.statusMessage = opts.statusMessage;
    this.fatal = opts.fatal;
    this.data = opts.data;
    if (opts.cause !== undefined) this.cause = opts.cause;

    if (opts.stack) {
      this.stack = opts.stack;
    } else if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

const defaultErrors = {
  BAD_REQUEST: { statusCode: 400, statusMessage: "Bad Request" },
  UNAUTHORIZED: { statusCode: 401, statusMessage: "Unauthorized" },
  FORBIDDEN: { statusCode: 403, statusMessage: "Forbidden" },
  NOT_FOUND: { statusCode: 404, statusMessage: "Not Found" },
  INTERNAL_ERROR: { statusCode: 500, statusMessage: "Internal Server Error" },
} satisfies Record<string, CreateErrorOptions>;

type DefaultErrorKey = keyof typeof defaultErrors;

/**
 * Cria um `NormalizedError`. Aceita uma chave conhecida (`"NOT_FOUND"`), uma
 * mensagem livre, ou um objeto de opções. `overrides` só se aplica quando o
 * primeiro argumento é uma string.
 */
export function createError(
  input: DefaultErrorKey | string | CreateErrorOptions,
  overrides?: CreateErrorOptions
): NormalizedError {
  if (typeof input === "string") {
    if (input in defaultErrors) {
      return new NormalizedError({
        ...defaultErrors[input as DefaultErrorKey],
        ...overrides,
      });
    }
    return new NormalizedError({
      ...overrides,
      message: input,
      statusCode: overrides?.statusCode ?? 500,
    });
  }
  return new NormalizedError(input);
}
