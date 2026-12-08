import { z } from "zod";

const vazioComoAusente = (v: unknown) => (v === "" || v === null ? undefined : v);

export const dinheiro = z.preprocess(
  vazioComoAusente,
  z.coerce.number().min(0).max(99999999.99).multipleOf(0.01),
);

export const inteiro = z.preprocess(
  vazioComoAusente,
  z.coerce.number().int().min(0).max(2147483647),
);

export const idParamSchema = z.object({ id: z.uuid() });

export const naoVazio = (dados: object) => Object.keys(dados).length > 0;
