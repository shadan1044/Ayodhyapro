import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Controller for uploading hotel data
export const uploadHotels = async (req, res) => {
  const hotels = req.body; // Expecting an array of hotel objects

  if (!Array.isArray(hotels) || hotels.length === 0) {
    return res
      .status(400)
      .json({ error: "Please provide an array of hotel data." });
  }

  try {
    // Uploading each hotel entry
    const createdHotels = await prisma.hotel.createMany({
      data: hotels.map((hotel) => ({
        name: hotel.name,
        ratings: hotel.ratings ?? null,
        priceForOne: hotel.priceForOne ?? null,
        contact: hotel.contact ?? null,
        location: hotel.location ?? null,
        checkIn: hotel.checkIn ?? null,
        checkOut: hotel.checkOut ?? null,
        mapLink: hotel.mapLink ?? null,
        images: hotel.images ?? [],
        distanceFromTemple: hotel.distanceFromTemple ?? null,
        distanceFromCC: hotel.distanceFromCC ?? null,
        distanceFromAirport: hotel.distanceFromAirport ?? null,
      })),
      skipDuplicates: true, // Avoids adding duplicate entries based on unique constraints
    });

    res.status(201).json({
      message: "Hotels uploaded successfully!",
      data: createdHotels,
    });
  } catch (error) {
    console.error("Error uploading hotels:", error);
    res.status(500).json({ error: "Failed to upload hotels." });
  }
};

export const getAllHotels = async (req, res) => {
  try {
    const hotels = await prisma.hotel.findMany();

    res.status(200).json({
      message: "Hotels fetched successfully!",
      data: hotels,
    });
  } catch (error) {
    console.error("Error fetching hotels:", error);
    res.status(500).json({ error: "Failed to fetch hotels." });
  }
};

export const getHotelById = async (req, res) => {
  const { id } = req.params;

  try {
    const hotel = await prisma.hotel.findUnique({
      where: { id },
    });

    if (!hotel) {
      return res.status(404).json({ error: "Hotel not found." });
    }

    res.status(200).json({
      message: "Hotel fetched successfully!",
      data: hotel,
    });
  } catch (error) {
    console.error("Error fetching hotel:", error);
    res.status(500).json({ error: "Failed to fetch hotel." });
  }
};
