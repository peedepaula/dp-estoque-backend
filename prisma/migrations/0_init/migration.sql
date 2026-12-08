-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "tipo_estado_enum" AS ENUM ('novo', 'seminovo', 'usado');

-- CreateEnum
CREATE TYPE "tipo_registro_enum" AS ENUM ('venda', 'compra');

-- CreateTable
CREATE TABLE "fotos" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "url_arquivo" TEXT NOT NULL,
    "local_arquivo" TEXT NOT NULL,
    "produto_id" UUID,

    CONSTRAINT "fotos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "produto" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nome" VARCHAR(255) NOT NULL,
    "descricao" TEXT NOT NULL DEFAULT 'Sem descrição.',
    "quantidade" INTEGER NOT NULL DEFAULT 0,
    "valor_minimo" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "valor_maximo" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "localizacao" TEXT,
    "estado" "tipo_estado_enum" NOT NULL,
    "vendidos" INTEGER NOT NULL DEFAULT 0,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "produto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "registro" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "valor" DECIMAL(10,2) DEFAULT 0.00,
    "descricao" TEXT DEFAULT 'Sem descrição.',
    "produto_id" UUID,
    "quantidade" INTEGER NOT NULL DEFAULT 0,
    "tipo" "tipo_registro_enum" NOT NULL,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "registro_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuario" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nome" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "senha_hash" TEXT NOT NULL,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "videos" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "url_arquivo" TEXT NOT NULL,
    "local_arquivo" TEXT NOT NULL,
    "produto_id" UUID,

    CONSTRAINT "videos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuario_email_key" ON "usuario"("email");

-- AddForeignKey
ALTER TABLE "fotos" ADD CONSTRAINT "fotos_produto_id_fkey" FOREIGN KEY ("produto_id") REFERENCES "produto"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "registro" ADD CONSTRAINT "registro_produto_id_fkey" FOREIGN KEY ("produto_id") REFERENCES "produto"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "videos" ADD CONSTRAINT "videos_produto_id_fkey" FOREIGN KEY ("produto_id") REFERENCES "produto"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
