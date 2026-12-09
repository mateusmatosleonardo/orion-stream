-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('COMMON', 'ORGANIZER', 'ADMIN');

-- CreateEnum
CREATE TYPE "PlayerPosition" AS ENUM ('GOL', 'ZAG', 'LAT', 'VOL', 'MEI', 'ATA');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "nick" VARCHAR(50) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "position" "PlayerPosition" NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'COMMON',
    "password" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_nick_key" ON "users"("nick");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
