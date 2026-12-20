-- CreateTable
CREATE TABLE "Hotel" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ratings" DOUBLE PRECISION,
    "priceForOne" TEXT,
    "contact" TEXT,
    "checkIn" TEXT,
    "checkOut" TEXT,
    "location" TEXT,
    "mapLink" TEXT,
    "distanceFromTemple" TEXT,
    "distanceFromCC" TEXT,
    "distanceFromAirport" TEXT,
    "images" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Hotel_pkey" PRIMARY KEY ("id")
);
