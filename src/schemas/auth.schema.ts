import { z } from "zod";
import { usuarioResponseSchema } from "./usuario.schema.js";

export const authEntrarSchema = z.object({
  email: z.email().toLowerCase(),
  senha: z.string().min(1).max(72),
});

export const authResponseSchema = z.object({
  token: z.string(),
  usuario: usuarioResponseSchema,
});

export type AuthEntrarDTO = z.infer<typeof authEntrarSchema>;
