import { z } from "zod";

export const usuarioResponseSchema = z.object({
  id: z.uuid(),
  nome: z.string(),
  email: z.string(),
});

