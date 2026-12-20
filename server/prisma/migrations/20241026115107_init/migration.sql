-- CreateTable
CREATE TABLE "Restaurant" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ratings" DOUBLE PRECISION,
    "priceForOne" TEXT,
    "contact" TEXT,
    "location" TEXT,
    "foodType" TEXT,
    "cuisines" TEXT,
    "openingTime" TEXT,
    "closingTime" TEXT,
    "mapLink" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Restaurant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NearbyPlace" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "distanceFromMandir" TEXT,
    "rating" DOUBLE PRECISION,
    "openingTime" TEXT,
    "closingTime" TEXT,
    "location" TEXT,
    "daysOpen" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NearbyPlace_pkey" PRIMARY KEY ("id")
);
