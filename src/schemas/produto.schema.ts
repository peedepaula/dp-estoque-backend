import { z } from "zod";
import { dinheiro, inteiro, naoVazio } from "./comum.schema.js";
import { fotoVideoResponseSchema } from "./foto-video.schema.js";

const estado = z.enum(["novo", "seminovo", "usado"]);

const produtoBase = z.object({
  nome: z.string().trim().min(1).max(255),
  descricao: z.string().trim().optional(),
  quantidade: inteiro,
  valor_minimo: dinheiro,
  valor_maximo: dinheiro,
  localizacao: z.string().trim().optional(),
  estado,
});

const erroValores = {
  message: "valor_maximo deve ser maior ou igual a valor_minimo",
  path: ["valor_maximo"],
};

export const produtoPostSchema = produtoBase.refine(
  (p) => p.valor_maximo >= p.valor_minimo,
  erroValores,
);

export const produtoPatchSchema = produtoBase
  .partial()
  .strict()
  .refine(naoVazio, "Informe ao menos um campo")
  .refine(
    (p) =>
      p.valor_minimo === undefined ||
      p.valor_maximo === undefined ||
      p.valor_maximo >= p.valor_minimo,
    erroValores,
  );

export const produtoResponseSchema = z
  .object({
    id: z.uuid(),
    nome: z.string(),
    descricao: z.string(),
    quantidade: z.number(),
    valorMinimo: z.coerce.number(),
    valorMaximo: z.coerce.number(),
    localizacao: z.string().nullable(),
    estado,
    vendidos: z.number(),
    fotos: z.array(fotoVideoResponseSchema),
    videos: z.array(fotoVideoResponseSchema),
    criadoEm: z.date(),
  })
  .transform(({ valorMinimo, valorMaximo, videos, criadoEm, ...p }) => ({
    ...p,
    valor_minimo: valorMinimo,
    valor_maximo: valorMaximo,
    video: videos[0] ?? null,
    criado_em: criadoEm,
  }));

export type ProdutoPostDTO = z.infer<typeof produtoPostSchema>;
export type ProdutoPatchDTO = z.infer<typeof produtoPatchSchema>;
