import json

# Function to process the images field
def process_images(hotel):
    if 'images' in hotel:
        hotel['images'] = hotel['images'].strip().split(', ')
    return hotel

# Read JSON data from a file
with open('/Users/anay/Downloads/hotels.json', 'r') as file:
    hotels = json.load(file)

# Process each hotel
hotels = [process_images(hotel) for hotel in hotels]

# Print the updated JSON data
print(json.dumps(hotels, indent=4))

# Optionally, write the updated JSON data back to a file
with open('/Users/anay/Downloads/hotels_formatted.json', 'w') as file:
    json.dump(hotels, file, indent=4)