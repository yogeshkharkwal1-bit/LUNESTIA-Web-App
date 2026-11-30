const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description: "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and direct access to the white sandy beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Malibu",
    country: "United States"
  },
  {
    title: "Luxury Beach Resort & Spa",
    description: "Experience ultimate luxury at this world-class beach resort featuring infinity pools, spa treatments, and oceanfront suites.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=60",
    },
    price: 2800,
    location: "Phuket",
    country: "Thailand"
  },
  {
    title: "Alpine Luxury Hotel & Suites",
    description: "Unplug and unwind in this premium mountain hotel surrounded by snow-capped peaks, cozy fireplaces, and top-tier hospitality.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=60",
    },
    price: 1900,
    location: "Aspen",
    country: "United States"
  },
  {
    title: "Tuscany Wine Estate & Hotel",
    description: "Experience the authentic charm of Italy in this historic vineyard hotel. Enjoy wine tasting and rolling hill views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Florence",
    country: "Italy"
  },
  {
    title: "Tropical Forest Eco-Resort",
    description: "Immerse yourself in nature at this stunning eco-friendly jungle resort with private bamboo villas and open-air dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=60",
    },
    price: 1100,
    location: "Ubud, Bali",
    country: "Indonesia"
  },
  {
    title: "Cancun All-Inclusive Beach Resort",
    description: "Step right out from your hotel room onto the turquoise Caribbean waters. Features multiple pools and beachside bars.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Cancun",
    country: "Mexico"
  },
  {
    title: "Lakeside Wooden Lodge & Restaurant",
    description: "Enjoy fine lakeside dining and cozy rooms at this peaceful waterfront lodge. Perfect for a quiet weekend escape.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=60",
    },
    price: 950,
    location: "Lake Tahoe",
    country: "United States"
  },
  {
    title: "Skyline Luxury Hotel Penthouse",
    description: "Indulge in 5-star hotel living with panoramic city views, rooftop bar access, and elite interior design.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Los Angeles",
    country: "United States"
  },
  {
    title: "Swiss Alps Ski Chalet Hotel",
    description: "Hit the slopes right from your doorstep at this deluxe ski-in/ski-out alpine hotel with heated indoor pools.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Verbier",
    country: "Switzerland"
  },
  {
    title: "Serengeti Luxury Safari Lodge",
    description: "Watch wildlife from your private balcony at this exclusive savannah resort offering guided safari tours.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Serengeti National Park",
    country: "Tanzania"
  },
  {
    title: "Amsterdam Canal Boutique Hotel",
    description: "Stay in a historic canal-side boutique hotel featuring modern vintage rooms and traditional Dutch hospitality.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Amsterdam",
    country: "Netherlands"
  },
  {
    title: "Private Island Overwater Resort",
    description: "Have an entire luxury overwater bungalow experience in an exclusive private island resort.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=60",
    },
    price: 6500,
    location: "Fiji",
    country: "Fiji"
  },
  {
    title: "Cotswolds Country Inn & Restaurant",
    description: "Escape to the picturesque countryside in this cozy historic stone inn offering gourmet meals and peaceful gardens.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Cotswolds",
    country: "United Kingdom"
  },
  {
    title: "Historic Boston Harbor Hotel",
    description: "Experience timeless elegance right by the waterfront in this famous Boston hotel and fine-dining restaurant.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Boston",
    country: "United States"
  },
  {
    title: "Bali Cliffside Ocean Resort",
    description: "Relax on dramatic cliffside terraces overlooking the ocean at this gorgeous boutique hotel in Bali.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=60",
    },
    price: 1900,
    location: "Bali",
    country: "Indonesia"
  },
  {
    title: "Canadian Rockies Mountain Resort",
    description: "Enjoy breathtaking alpine lake views and world-class spa facilities at this premier Canadian resort.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Banff",
    country: "Canada"
  },
  {
    title: "South Beach Art Deco Hotel",
    description: "Step right into the vibrant nightlife and historic 1920s architecture of this iconic Miami beach hotel.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=60",
    },
    price: 1700,
    location: "Miami",
    country: "United States"
  },
  {
    title: "Scottish Highland Castle Hotel",
    description: "Live like royalty in this historic Scottish castle hotel surrounded by grand halls and lush green highlands.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=60",
    },
    price: 4100,
    location: "Scottish Highlands",
    country: "United Kingdom"
  },
  {
    title: "Dubai Desert Oasis Resort & Spa",
    description: "Experience unmatched luxury in the heart of the golden dunes with private pools and fine dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=60",
    },
    price: 4800,
    location: "Dubai",
    country: "United Arab Emirates"
  },
  {
    title: "Mykonos Cliffside Beach Hotel",
    description: "Soak up the Greek sun in this whitewashed cliffside resort featuring stunning Aegean sea views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=800&q=60",
    },
    price: 2600,
    location: "Mykonos",
    country: "Greece"
  },
  {
    title: "Santorini Caldera View Suite",
    description: "Experience the iconic blue domes and sunset views from a luxury cave suite carved into the cliff.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=60",
    },
    price: 2900,
    location: "Santorini",
    country: "Greece"
  },
  {
    title: "Maldives Sunset Water Villa",
    description: "Direct access to the crystal clear lagoon, private sun deck, and glass-bottom floor panels.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=60",
    },
    price: 5500,
    location: "Maldives",
    country: "Maldives"
  },
  {
    title: "Parisian Luxury Boutique Hotel",
    description: "Located near the city center, offering chic French decor, gourmet breakfast, and cozy rooms.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=60",
    },
    price: 2100,
    location: "Paris",
    country: "France"
  },
  {
    title: "Kyoto Traditional Ryokan & Spa",
    description: "Experience authentic Japanese hospitality with tatami rooms, hot spring onsen baths, and Zen gardens.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=60",
    },
    price: 1850,
    location: "Kyoto",
    country: "Japan"
  },
  {
    title: "Goa Beachfront Party Resort",
    description: "Enjoy vibrant beachside vibes, beach shacks, live music, and direct access to the Arabian Sea.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=60",
    },
    price: 1300,
    location: "Goa",
    country: "India"
  },
  {
    title: "Udaipur Lakeside Heritage Palace",
    description: "Live like a maharaja in this royal lakeside heritage hotel overlooking the famous Pichola lake.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1585412727339-54e4bae52bf9?auto=format&fit=crop&w=800&q=60",
    },
    price: 3400,
    location: "Udaipur",
    country: "India"
  },
  {
    title: "Manali Snow Peak Mountain Resort",
    description: "Surrounded by pine forests and snow-covered peaks, perfect for a cozy winter retreat and bonfires.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=60",
    },
    price: 1400,
    location: "Manali",
    country: "India"
  },
  {
    title: "Kerala Backwater Houseboat Hotel",
    description: "Float through serene backwaters with full modern amenities, traditional Kerala meals, and open deck views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Alleppey",
    country: "India"
  },
  {
    title: "Phuket Tropical Beach Villa",
    description: "Private pool, lush tropical gardens, and walking distance to the crystal blue shores of Thailand.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=60",
    },
    price: 2400,
    location: "Phuket",
    country: "Thailand"
  },
  {
    title: "Swiss Alpine Luxury Chalet",
    description: "Enjoy hot chocolate by the stone fireplace with majestic views of the Swiss mountains.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=60",
    },
    price: 3200,
    location: "Zermatt",
    country: "Switzerland"
  },
  {
    title: "Maui Oceanfront Resort",
    description: "Watch turtles from the balcony of this gorgeous Hawaiian resort featuring world-class dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
    },
    price: 3100,
    location: "Maui",
    country: "United States"
  },
  {
    title: "Amalfi Coast Cliff Hotel",
    description: "Overlooking the vibrant blue waters of the Italian coast with colorful cliffside architecture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=60",
    },
    price: 3600,
    location: "Amalfi",
    country: "Italy"
  },
  {
    title: "Prague Old Town Historic Hotel",
    description: "Step straight into medieval history with gothic architecture, cobblestone streets, and fine dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=60",
    },
    price: 1550,
    location: "Prague",
    country: "Czech Republic"
  },
  {
    title: "Reykjavik Northern Lights Lodge",
    description: "Cozy up in a glass-roof cabin specially designed for viewing the magical Northern Lights.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60",
    },
    price: 2700,
    location: "Reykjavik",
    country: "Iceland"
  },
  {
    title: "Barcelona Beachfront Hotel",
    description: "Combine city exploration with beach relaxation at this modern hotel right beside Barceloneta beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Barcelona",
    country: "Spain"
  }
];

module.exports = { data: sampleListings };