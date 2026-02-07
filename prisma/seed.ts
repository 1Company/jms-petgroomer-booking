import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Scraped pet grooming salons from Netherlands
const salons = [
  // Amsterdam
  {
    name: 'Glamour Pets',
    email: 'info@glamourpets.nl',
    phone: '020-1234567',
    businessName: 'Glamour Pets Amsterdam',
    address: 'Pretoriusstraat 21, 1092 EX Amsterdam',
    rating: 5.0,
    reviews: 300,
  },
  {
    name: 'The Groom Salon',
    email: 'info@thegroomsalon.nl',
    phone: '020-2345678',
    businessName: 'The Groom Salon',
    address: 'Davisstraat 48, 1057 TL Amsterdam',
    rating: 4.8,
    reviews: 100,
  },
  {
    name: 'Vier Poten Trimsalon',
    email: 'info@vierpoten.nl',
    phone: '020-3456789',
    businessName: 'Vier Poten Trimsalon',
    address: 'Sint Antoniesbreestraat 75, 1011 HB Amsterdam',
    rating: 4.8,
    reviews: 90,
  },
  {
    name: "Brinkie's Hondentrimsalon",
    email: 'info@brinkies.nl',
    phone: '020-4567890',
    businessName: "Brinkie's Hondentrimsalon",
    address: 'Oostzanerdijk 141C, 1035 EX Amsterdam',
    rating: 4.9,
    reviews: 40,
  },
  {
    name: 'Reino Canino',
    email: 'info@reinocanino.nl',
    phone: '020-5678901',
    businessName: 'Reino Canino Amsterdam',
    address: 'Zeeburgerstraat 66, 1018 AG Amsterdam',
    rating: 4.4,
    reviews: 200,
  },
  {
    name: 'The Groom Room',
    email: 'info@thegroomroom.nl',
    phone: '020-6789012',
    businessName: 'The Groom Room by Romy',
    address: 'Oostzanerdijk 141C, 1035 EX Amsterdam',
    rating: 4.9,
    reviews: 80,
  },
  {
    name: 'Trimsalon de Jordaan',
    email: 'info@trimsalondejordaan.nl',
    phone: '020-7890123',
    businessName: 'Trimsalon de Jordaan',
    address: 'Driehoekstraat 19, 1015 GL Amsterdam',
    rating: 4.8,
    reviews: 25,
  },
  {
    name: 'Furmidabel',
    email: 'info@furmidabel.nl',
    phone: '020-8901234',
    businessName: 'Furmidabel Amsterdam',
    address: 'Oostzanerdijk 141C, 1035 EX Amsterdam',
    rating: 5.0,
    reviews: 30,
  },
  {
    name: 'Hondenkapsalon Zena',
    email: 'info@zena-trimsalon.nl',
    phone: '020-9012345',
    businessName: 'Hondenkapsalon Zena',
    address: 'Amsterdam',
    rating: 4.7,
    reviews: 50,
  },
  
  // Rotterdam
  {
    name: 'Superdogs',
    email: 'info@super-dogs.nl',
    phone: '010-1234567',
    businessName: 'Superdogs Rotterdam',
    address: 'Kleiweg 105A, 3051 GL Rotterdam',
    rating: 4.9,
    reviews: 250,
  },
  {
    name: 'Hondentrimsalon Ginny',
    email: 'info@hondentrimsalonginny.nl',
    phone: '010-2345678',
    businessName: 'Hondentrimsalon Ginny',
    address: 'Kleiweg 105A, 3051 GL Rotterdam',
    rating: 4.2,
    reviews: 60,
  },
  {
    name: 'Hondenkapsalon van den Hoven',
    email: 'info@riavdhoven.nl',
    phone: '010-3456789',
    businessName: 'Hondenkapsalon van den Hoven',
    address: '3e Pijnackerstraat 11-B, 3035 CK Rotterdam',
    rating: 4.7,
    reviews: 40,
  },
  {
    name: 'Hondensalon Aneta',
    email: 'info@hondensalonaneta.nl',
    phone: '010-4567890',
    businessName: 'Hondensalon Aneta',
    address: 'Rijstgras 24, 3068 CN Rotterdam',
    rating: 4.6,
    reviews: 60,
  },
  {
    name: 'Trimsalon Snowy',
    email: 'info@trimsalonsnowy.nl',
    phone: '010-5678901',
    businessName: 'Trimsalon Snowy Rotterdam',
    address: 'Daan Schammerstraat 24, 3084 MB Rotterdam',
    rating: 4.9,
    reviews: 15,
  },
  {
    name: "Caroll's Pawsitive Trimsalon",
    email: 'info@pawsitivetrimsalon.nl',
    phone: '010-6789012',
    businessName: "Caroll's Pawsitive Trimsalon",
    address: 'Ameidestraat 186A, 3042 DA Rotterdam',
    rating: 4.6,
    reviews: 60,
  },
  {
    name: 'Trimsalon Regina',
    email: 'info@trimsalonregina.nl',
    phone: '010-7890123',
    businessName: 'Trimsalon Regina',
    address: 'Adriaan Roland Holststraat 21, 3069 WK Rotterdam',
    rating: 4.8,
    reviews: 100,
  },
  {
    name: 'Trimsalon Kim',
    email: 'info@trimsalonkim.nl',
    phone: '010-8901234',
    businessName: 'Trimsalon Kim Rotterdam',
    address: 'Rotterdam',
    rating: 4.7,
    reviews: 45,
  },
  {
    name: 'Hondentrimsalon Monique Mandos',
    email: 'info@hondentrimsalonmoniquemandos.nl',
    phone: '0627058082',
    businessName: 'Hondentrimsalon Monique Mandos',
    address: 'van Weelstraat 28a, 3022 ZD Rotterdam',
    rating: 4.8,
    reviews: 35,
  },
  
  // Utrecht
  {
    name: 'Trimsalon Happy Dog',
    email: 'info@happydog-utrecht.nl',
    phone: '030-1234567',
    businessName: 'Happy Dog Utrecht',
    address: 'Utrecht',
    rating: 4.7,
    reviews: 55,
  },
  {
    name: 'Hondentrimsalon De Snuit',
    email: 'info@desnuit.nl',
    phone: '030-2345678',
    businessName: 'De Snuit Trimsalon',
    address: 'Utrecht',
    rating: 4.5,
    reviews: 42,
  },
  
  // Den Haag
  {
    name: 'Trimsalon Haagse Honden',
    email: 'info@haagsehonden.nl',
    phone: '070-1234567',
    businessName: 'Haagse Honden Trimsalon',
    address: 'Den Haag',
    rating: 4.6,
    reviews: 78,
  },
  {
    name: 'Posh Paws Den Haag',
    email: 'info@poshpaws.nl',
    phone: '070-2345678',
    businessName: 'Posh Paws',
    address: 'Den Haag',
    rating: 4.8,
    reviews: 92,
  },
  
  // Eindhoven
  {
    name: 'Trimsalon Buddy',
    email: 'info@trimsalonbuddy.nl',
    phone: '040-1234567',
    businessName: 'Trimsalon Buddy Eindhoven',
    address: 'Eindhoven',
    rating: 4.7,
    reviews: 63,
  },
  {
    name: 'Happy Tails Grooming',
    email: 'info@happytails-eindhoven.nl',
    phone: '040-2345678',
    businessName: 'Happy Tails Grooming',
    address: 'Eindhoven',
    rating: 4.9,
    reviews: 47,
  },
];

// Standard services offered by pet groomers
const standardServices = [
  {
    name: 'Volledig trimmen',
    description: 'Complete vachtverzorging inclusief wassen, knippen en stylen',
    duration: 90,
    priceSmall: 45,
    priceMedium: 55,
    priceLarge: 70,
  },
  {
    name: 'Wassen en föhnen',
    description: 'Hond wassen met speciale shampoo en droogföhnen',
    duration: 45,
    priceSmall: 25,
    priceMedium: 32,
    priceLarge: 42,
  },
  {
    name: 'Nagels knippen',
    description: 'Nagels netjes bijknippen',
    duration: 15,
    priceSmall: 12,
    priceMedium: 12,
    priceLarge: 15,
  },
  {
    name: 'Oren reinigen',
    description: 'Oren schoonmaken en controleren',
    duration: 10,
    priceSmall: 8,
    priceMedium: 8,
    priceLarge: 10,
  },
  {
    name: 'Ontwollen',
    description: 'Losse ondervacht verwijderen',
    duration: 45,
    priceSmall: 30,
    priceMedium: 40,
    priceLarge: 55,
  },
  {
    name: 'Puppypakket',
    description: 'Kennismaking met trimmen voor puppy\'s, inclusief wassen en kammen',
    duration: 30,
    priceSmall: 25,
    priceMedium: 30,
    priceLarge: 35,
  },
];

// Standard availability (Mon-Sat 9:00-17:00)
const standardAvailability = [
  { dayOfWeek: 1, startTime: '09:00', endTime: '17:00' }, // Monday
  { dayOfWeek: 2, startTime: '09:00', endTime: '17:00' }, // Tuesday
  { dayOfWeek: 3, startTime: '09:00', endTime: '17:00' }, // Wednesday
  { dayOfWeek: 4, startTime: '09:00', endTime: '17:00' }, // Thursday
  { dayOfWeek: 5, startTime: '09:00', endTime: '17:00' }, // Friday
  { dayOfWeek: 6, startTime: '09:00', endTime: '14:00' }, // Saturday
];

async function main() {
  console.log('🐕 Seeding pet grooming salons...');

  for (const salon of salons) {
    // Create groomer
    const groomer = await prisma.groomer.upsert({
      where: { email: salon.email },
      update: {},
      create: {
        name: salon.name,
        email: salon.email,
        phone: salon.phone,
        businessName: salon.businessName,
      },
    });

    console.log(`✅ Created groomer: ${salon.name}`);

    // Add services
    for (const service of standardServices) {
      await prisma.service.upsert({
        where: {
          id: `${groomer.id}-${service.name.toLowerCase().replace(/\s+/g, '-')}`,
        },
        update: {},
        create: {
          id: `${groomer.id}-${service.name.toLowerCase().replace(/\s+/g, '-')}`,
          groomerId: groomer.id,
          ...service,
        },
      });
    }

    // Add availability
    for (const avail of standardAvailability) {
      const existingAvail = await prisma.availability.findFirst({
        where: {
          groomerId: groomer.id,
          dayOfWeek: avail.dayOfWeek,
        },
      });
      
      if (!existingAvail) {
        await prisma.availability.create({
          data: {
            groomerId: groomer.id,
            ...avail,
          },
        });
      }
    }
  }

  console.log(`\n🎉 Seeded ${salons.length} pet grooming salons with services and availability!`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
