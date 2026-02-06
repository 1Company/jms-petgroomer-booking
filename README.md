# 🐕 TrimBoek - Online Booking voor Hondentrimmers

Een simpel en modern boekingssysteem speciaal ontworpen voor hondentrimmers.

## Features

### Voor Klanten
- **Online boeken** - 24/7 beschikbaar
- **Prijzen per hondgrootte** - Direct zien wat het kost
- **Stap-voor-stap booking** - Dienst → Datum/tijd → Hondinfo → Bevestigen
- **Automatische bevestiging** - Email bevestiging na boeking

### Voor Trimmers
- **Agenda overzicht** - Alle afspraken op één plek
- **Klant notities** - "Bang voor föhn", "Bijt soms" etc.
- **Status tracking** - Wachtend, Bevestigd, Voltooid
- **Omzet inzicht** - Dagelijkse/wekelijkse totalen

## Tech Stack

- **Next.js 14** - React framework
- **Tailwind CSS** - Styling
- **Prisma** - Database ORM
- **SQLite** - Database (makkelijk upgraden naar PostgreSQL)

## Installatie

```bash
# Clone de repo
git clone https://github.com/1Company/jms-petgroomer-booking.git
cd jms-petgroomer-booking

# Installeer dependencies
npm install

# Setup database
npx prisma db push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Demo

- **Homepage:** `/`
- **Booking flow:** `/book/demo`
- **Admin dashboard:** `/admin`

## Deployment (Vercel)

1. Push naar GitHub
2. Verbind met Vercel
3. Voeg environment variables toe:
   - `DATABASE_URL` - Je database URL (of gebruik SQLite voor demo)
4. Deploy!

### Met PostgreSQL (productie)

```env
DATABASE_URL="postgresql://user:password@host:5432/db?schema=public"
```

Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

## Roadmap

- [ ] SMS herinneringen (24u voor afspraak)
- [ ] iDEAL betalingen
- [ ] Multi-medewerker support
- [ ] Wachtlijst bij volgeboekt
- [ ] Integratie met Moneybird

## Licentie

MIT - Gemaakt door JMS 🎩
