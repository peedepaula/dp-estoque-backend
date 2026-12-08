import { z } from "zod";

const arquivo = (prefixo: "image/" | "video/") =>
  z.object(
    {
      mimetype: z.string().startsWith(prefixo, "Tipo de arquivo inválido"),
      size: z.number().positive(),
      originalname: z.string(),
    },
    "Arquivo obrigatório",
  );

export const fotoArquivoSchema = z.looseObject(arquivo("image/").shape);
export const videoArquivoSchema = z.looseObject(arquivo("video/").shape);

export const fotoVideoResponseSchema = z.object({
  id: z.uuid(),
  url_arquivo: z.string(),
});
