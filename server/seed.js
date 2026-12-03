import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import Property from './models/Property.js';
import User from './models/User.js';
import Booking from './models/Booking.js';
import Review from './models/Review.js';

dotenv.config();

const MOCK_PROPERTIES = [
  {
    title: 'Neon Oasis Penthouse',
    location: 'Cyber City, Neo Tokyo',
    pricePerNight: 350,
    images: [
      '/assets/prop1.png',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Experience futuristic luxury towering above Neo Tokyo. Features panoramic floor-to-ceiling skyline views, custom ambient cyber-lighting, a private terrace jacuzzi, and high-tech smart living automation.',
    amenities: ['Ultra-fast WiFi', 'Panoramic City View', 'Private Jacuzzi', 'Smart Automation', 'Air Conditioning', 'Kitchen']
  },
  {
    title: 'Glass Forest Retreat',
    location: 'Emerald Woods, Oregon',
    pricePerNight: 280,
    images: [
      '/assets/prop2.png',
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Immerse yourself in nature within a fully glazed, architect-designed forest sanctuary. Surrounded by old-growth pines with a cedar wood-burning sauna, fire pit, and seamless indoor-outdoor living.',
    amenities: ['High-speed WiFi', 'Cedar Sauna', 'Outdoor Fire Pit', 'Chef Kitchen', 'Forest View', 'Free Parking']
  },
  {
    title: 'Quantum Skyline Villa',
    location: 'Financial District, NY',
    pricePerNight: 520,
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A duplex penthouse sanctuary overlooking the Manhattan skyline. Highlights include soaring 20-foot ceilings, curated modern art, a private heated infinity plunge pool, and dedicated concierge service.',
    amenities: ['Concierge Service', 'Private Plunge Pool', 'High-speed WiFi', 'Dedicated Workspace', 'Gym Access', 'Valet Parking']
  },
  {
    title: 'Minimalist Desert Haven',
    location: 'Mojave Desert, California',
    pricePerNight: 310,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An architectural marvel blending raw rammed-earth walls with minimalist Japanese desert design. Features an outdoor stargazing deck, heated saltwater pool, and silence under the vast Mojave skies.',
    amenities: ['Stargazing Deck', 'Saltwater Pool', 'Solar Powered', 'Air Conditioning', 'Full Kitchen', 'EV Charger']
  },
  {
    title: 'Cliffside Infinity Edge',
    location: 'Amalfi Coast, Italy',
    pricePerNight: 850,
    images: [
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Perched dramatic 300 meters above the azure Tyrrhenian Sea. Offers tiered lemon garden terraces, private cliffside elevator to the sea, heated infinity edge pool, and personalized Italian breakfast.',
    amenities: ['Infinity Pool', 'Sea Access', 'Daily Breakfast', 'WiFi', 'Air Conditioning', 'Wine Cellar']
  },
  {
    title: 'The Obsidian Chalet',
    location: 'Swiss Alps, Switzerland',
    pricePerNight: 920,
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Black timber and smoked glass alpine chalet with direct ski-in/ski-out access. Includes a heated indoor pool, Nordic steam spa, glass fireplace, and sweeping views of the Matterhorn peaks.',
    amenities: ['Ski-in / Ski-out', 'Indoor Heated Pool', 'Nordic Steam Spa', 'Fireplace', 'Heated Boot Room', 'WiFi']
  },
  {
    title: 'Floating Lotus Resort',
    location: 'Bali, Indonesia',
    pricePerNight: 450,
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Over-water sanctuary suspended above tranquil lily ponds amidst lush tropical jungle. Open-air rain showers, natural stone plunge pool, and daily yoga pavilion access in Ubud heartland.',
    amenities: ['Private Plunge Pool', 'Open-air Bath', 'Yoga Pavilion', 'Tropical Breakfast', 'WiFi', 'Air Conditioning']
  },
  {
    title: 'Mid-Century Modern Escape',
    location: 'Palm Springs, California',
    pricePerNight: 290,
    images: [
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Authentic 1960s restored architectural gem featuring clean geometric lines, original vintage furnishings, turquoise swimming pool, outdoor wet bar, and dramatic views of Mount San Jacinto.',
    amenities: ['Private Pool', 'Outdoor Bar & BBQ', 'Vintage Record Player', 'WiFi', 'Air Conditioning', 'Fire Pit']
  },
  {
    title: 'Urban Jungle Loft',
    location: 'Shibuya, Tokyo',
    pricePerNight: 180,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A peaceful green oasis nestled directly in the vibrant heart of Shibuya. Features lush indoor botanical gardens, tatami meditation corner, ergonomic workspace, and high-speed fiber internet.',
    amenities: ['High-speed Fiber WiFi', 'Ergonomic Workspace', 'Indoor Plants', 'Washer & Dryer', 'Air Conditioning']
  },
  {
    title: 'Sapphire Cove Estate',
    location: 'Santorini, Greece',
    pricePerNight: 670,
    images: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Whitewashed cave villa sculpted into the caldera volcanic rock. Watch world-famous Oia sunsets from your private heated cave hot tub and expansive sunset terrace.',
    amenities: ['Caldera Sunset View', 'Cave Hot Tub', 'Complimentary Wine', 'Air Conditioning', 'WiFi', 'Kitchen']
  },
  {
    title: 'Brutalist Concrete Bunker',
    location: 'Berlin, Germany',
    pricePerNight: 220,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Iconic raw architectural space transformed into a gallery-level residence in Berlin Mitte. Raw cast concrete, acoustic studio monitors, curated vinyl collection, and warm minimalist lighting.',
    amenities: ['High-fidelity Sound System', 'Vinyl Collection', 'Underfloor Heating', 'WiFi', 'Dedicated Workspace']
  },
  {
    title: 'Aurora Borealis Igloo',
    location: 'Tromso, Norway',
    pricePerNight: 590,
    images: [
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Thermal glass dome designed for witnessing the magical Northern Lights straight from your heated king-sized bed. Includes private sauna, snowmobile tour booking, and Arctic breakfast.',
    amenities: ['Thermal Glass Dome', 'Northern Lights Alerts', 'Private Sauna', 'Heated Floors', 'Complimentary Breakfast']
  },
  {
    title: 'Tropical Treehouse Retreat',
    location: 'Kauai, Hawaii',
    pricePerNight: 410,
    images: [
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Handcrafted luxury treehouse nestled 35 feet up in the canopy of a tropical Hawaiian rainforest. Features outdoor rainfall shower, suspension bridges, and soothing trade wind breezes.',
    amenities: ['Canopy Ocean Views', 'Outdoor Rain Shower', 'Organic Kona Coffee', 'WiFi', 'Beach Gear Provided']
  }
];

const seedDB = async () => {
  try {
    const maskedUri = (process.env.MONGO_URI || '').replace(/:([^:@]{3,})@/, ':***@');
    console.log('Connecting to MongoDB Atlas at:', maskedUri);
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected successfully to MongoDB Atlas.');

    // Clear existing data across all collections
    await User.deleteMany({});
    await Property.deleteMany({});
    await Booking.deleteMany({});
    await Review.deleteMany({});
    console.log('Cleared existing collections (Users, Properties, Bookings, Reviews).');

    // Create Hashed Password for seed users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('staynest123', salt);

    // 1. Create Admin Host User
    const hostUser = new User({
      name: 'StayNest Admin Host',
      email: 'admin@staynest.com',
      password: hashedPassword,
      isHost: true,
      favorites: []
    });
    const savedHost = await hostUser.save();
    console.log('Created Admin Host: admin@staynest.com (Password: staynest123)');

    // 2. Create Regular Guest Users
    const guestUser = new User({
      name: 'Alex Morgan',
      email: 'guest@staynest.com',
      password: hashedPassword,
      isHost: false,
      favorites: []
    });
    const savedGuest = await guestUser.save();
    console.log('Created Guest User: guest@staynest.com (Password: staynest123)');

    const guestUser2 = new User({
      name: 'Sarah Chen',
      email: 'sarah@staynest.com',
      password: hashedPassword,
      isHost: false,
      favorites: []
    });
    const savedGuest2 = await guestUser2.save();
    console.log('Created Guest User: sarah@staynest.com (Password: staynest123)');

    // 3. Insert All Properties
    const propertiesToInsert = MOCK_PROPERTIES.map(p => ({
      ...p,
      host: savedHost._id
    }));

    const insertedProperties = await Property.insertMany(propertiesToInsert);
    console.log(`Inserted ${insertedProperties.length} luxury properties.`);

    // 4. Update Guest Favorites (Add 3 properties to Alex's wishlist)
    savedGuest.favorites = [
      insertedProperties[0]._id, // Neon Oasis Penthouse
      insertedProperties[2]._id, // Quantum Skyline Villa
      insertedProperties[4]._id  // Cliffside Infinity Edge
    ];
    await savedGuest.save();
    console.log('Updated guest user wishlist favorites.');

    // 5. Create Sample Bookings for guest user
    const sampleBookings = [
      {
        property: insertedProperties[0]._id, // Neon Oasis Penthouse
        guest: savedGuest._id,
        checkIn: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        checkOut: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000), // 9 days from now
        totalPrice: insertedProperties[0].pricePerNight * 4,
        status: 'confirmed'
      },
      {
        property: insertedProperties[1]._id, // Glass Forest Retreat
        guest: savedGuest._id,
        checkIn: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), // 20 days ago
        checkOut: new Date(Date.now() - 17 * 24 * 60 * 60 * 1000), // 17 days ago
        totalPrice: insertedProperties[1].pricePerNight * 3,
        status: 'confirmed'
      }
    ];
    await Booking.insertMany(sampleBookings);
    console.log(`Inserted ${sampleBookings.length} sample bookings for Alex Morgan.`);

    // 6. Create Realistic Reviews for Properties
    const sampleReviews = [
      {
        property: insertedProperties[0]._id,
        user: savedGuest._id,
        rating: 5,
        comment: 'Mind-blowing penthouse! The views over Neo Tokyo at night are simply unmatched. Everything was pristine, seamless high-tech amenities, and the host was ultra-responsive.'
      },
      {
        property: insertedProperties[0]._id,
        user: savedGuest2._id,
        rating: 5,
        comment: 'One of the best stays of my life. The futuristic styling and private terrace jacuzzi made it feel like a film set.'
      },
      {
        property: insertedProperties[1]._id,
        user: savedGuest._id,
        rating: 5,
        comment: 'A peaceful sanctuary in the forest. The cedar wood sauna after a chilly morning hike was perfection.'
      },
      {
        property: insertedProperties[2]._id,
        user: savedGuest2._id,
        rating: 5,
        comment: 'Incredible Manhattan skyline villa! The infinity plunge pool was surreal and the concierge took care of every single request.'
      },
      {
        property: insertedProperties[3]._id,
        user: savedGuest._id,
        rating: 5,
        comment: 'Pure peace. The stargazing deck in the Mojave desert is an experience everyone needs to have once.'
      },
      {
        property: insertedProperties[4]._id,
        user: savedGuest2._id,
        rating: 5,
        comment: 'Breathtaking Amalfi cliffside views. Having private access straight to the turquoise water made it an unforgettable vacation.'
      },
      {
        property: insertedProperties[5]._id,
        user: savedGuest._id,
        rating: 5,
        comment: 'Direct ski-in / ski-out access and the indoor heated pool looking out on snowy peaks was pure luxury.'
      }
    ];
    await Review.insertMany(sampleReviews);
    console.log(`Inserted ${sampleReviews.length} authentic property reviews.`);

    console.log('\n==========================================');
    console.log('🎉 MongoDB database setup & seeding completed successfully!');
    console.log('Database Name: staynest');
    console.log('Total Properties: ' + insertedProperties.length);
    console.log('Total Users: 3 (1 Host, 2 Guests)');
    console.log('Host Account:  admin@staynest.com  | Password: staynest123');
    console.log('Guest Account: guest@staynest.com  | Password: staynest123');
    console.log('==========================================\n');

    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDB();
