import { z } from "zod";
import { dinheiro, inteiro, naoVazio } from "./comum.schema.js";

const tipo = z.enum(["venda", "compra"]);

const registroBase = z.object({
  valor: dinheiro,
  descricao: z.string().trim().optional(),
  produto_id: z.uuid().optional(),
  quantidade: inteiro.refine((n) => n > 0, "quantidade deve ser maior que zero"),
  tipo,
});

export const registroPostSchema = registroBase;

export const registroPatchSchema = registroBase
  .partial()
  .strict()
  .refine(naoVazio, "Informe ao menos um campo");

export const registroResponseSchema = z
  .object({
    id: z.uuid(),
    valor: z.coerce.number().nullable(),
    descricao: z.string().nullable(),
    produto: z.object({ id: z.uuid(), nome: z.string() }).nullable(),
    quantidade: z.number(),
    tipo,
    criadoEm: z.date(),
    atualizadoEm: z.date(),
  })
  .transform(({ criadoEm, atualizadoEm, ...r }) => ({
    ...r,
    criado_em: criadoEm,
    atualizado_em: atualizadoEm,
  }));

export type RegistroPostDTO = z.infer<typeof registroPostSchema>;
export type RegistroPatchDTO = z.infer<typeof registroPatchSchema>;
