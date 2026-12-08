import { z } from "zod";

export const usuarioPostSchema = z.object({
  nome: z.string().trim().min(1).max(255),
  email: z.email().max(255).toLowerCase(),
  senha: z.string().min(8).max(72),
});

export const usuarioResponseSchema = z.object({
  id: z.uuid(),
  nome: z.string(),
  email: z.string(),
});

export type UsuarioPostDTO = z.infer<typeof usuarioPostSchema>;
