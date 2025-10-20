/*
  Warnings:

  - You are about to drop the column `createdAt` on the `GeoFence` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `GeoFence` table. All the data in the column will be lost.
  - You are about to drop the column `latitude` on the `GeoFence` table. All the data in the column will be lost.
  - You are about to drop the column `longitude` on the `GeoFence` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `GeoFence` table. All the data in the column will be lost.
  - Added the required column `coordinates` to the `GeoFence` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "GeoFence" DROP COLUMN "createdAt",
DROP COLUMN "isActive",
DROP COLUMN "latitude",
DROP COLUMN "longitude",
DROP COLUMN "updatedAt",
ADD COLUMN     "coordinates" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Alert" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isRead" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Alert_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Alert" ADD CONSTRAINT "Alert_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
