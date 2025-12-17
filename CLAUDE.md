# Exclusive Talent Booking Platform

## Project Overview

A premium Next.js 14 booking platform for exclusive talent/entertainment bookings. Features a luxury aesthetic with booking calendars, multi-currency support, and multiple payment processors.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Animations:** Framer Motion
- **Calendar:** React Day Picker + date-fns
- **Icons:** Lucide React
- **Payments:** Helio (Solana/crypto), with stubs for Stripe and BTCPay

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── exchange/      # Currency exchange rates
│   │   └── payment/       # Payment initialization, verification, methods
│   ├── booking/           # Booking page
│   ├── gallery/           # Gallery/portfolio page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── booking/           # Booking flow components
│   │   ├── BookingCalendar.tsx
│   │   ├── DurationSelector.tsx
│   │   ├── ServiceTierSelector.tsx
│   │   ├── PriceSummary.tsx
│   │   └── CurrencySelector.tsx
│   ├── gallery/           # Gallery/portfolio components
│   │   ├── MasonryGrid.tsx
│   │   ├── VideoGrid.tsx
│   │   ├── Lightbox.tsx
│   │   └── ThemeFilter.tsx
│   ├── layout/            # Layout components (Header, Footer)
│   ├── payment/           # Payment components
│   │   ├── PaymentMethodSelector.tsx
│   │   ├── CheckoutFlow.tsx
│   │   ├── HelioCurrencySelector.tsx
│   │   └── HelioCheckoutWrapper.tsx
│   └── ui/                # Base UI components (Button, Input, Card, etc.)
├── data/
│   └── media.ts           # Media content data
├── hooks/                 # Custom React hooks
│   ├── usePriceCalculator.ts
│   ├── useCurrencyConverter.ts
│   ├── useBookingForm.ts
│   └── useLightbox.ts
├── lib/
│   ├── payment/           # Payment processor implementations
│   │   ├── PaymentProcessorFactory.ts
│   │   └── processors/    # Individual payment processors
│   │       ├── HelioPayment.ts
│   │       ├── ManualCryptoPayment.ts
│   │       ├── BankTransferPayment.ts
│   │       ├── StripePayment.stub.ts
│   │       └── BTCPayPayment.stub.ts
│   └── utils/             # Utility functions
│       ├── cn.ts          # Tailwind class merging
│       └── currency.ts    # Currency formatting
└── types/                 # TypeScript type definitions
    ├── index.ts           # Core types
    └── payment.ts         # Payment processor interfaces
```

## Key Architecture Patterns

### Payment Processing (Strategy Pattern)

Payment processors implement the `PaymentProcessor` interface in `src/types/payment.ts`. To add a new payment provider:

1. Create a new file in `src/lib/payment/processors/`
2. Implement the `PaymentProcessor` interface
3. Register in `PaymentProcessorFactory.ts`

Current processors:
- **HelioPayment** - Solana-based crypto payments (active)
- **ManualCryptoPayment** - Manual crypto with wallet addresses
- **BankTransferPayment** - Traditional bank transfers
- **StripePayment** - Stub for credit card payments
- **BTCPayPayment** - Stub for Bitcoin payments

### Booking System

- Duration-based pricing with multipliers
- Service tier selection with price modifiers
- Real-time currency conversion
- Calendar-based date selection

### Media Gallery

- Theme-based filtering (editorial, evening, fitness, lifestyle, travel)
- Masonry grid layout for images
- Video grid support
- Lightbox for full-screen viewing

## Design System

### Brand Colors (defined in Tailwind config)

- `brand-charcoal` - Primary dark background
- `brand-graphite` - Secondary dark
- `brand-smoke` - Muted text/borders
- `brand-cream` - Primary light text
- `brand-gold` - Accent/highlight color

### Typography

Uses display fonts with a luxury aesthetic. Text sizes follow responsive patterns (`text-5xl md:text-7xl`).

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Development Notes

- All prices are stored in USD; conversion happens at display time
- The `@/` alias maps to the `src/` directory
- Components use barrel exports (`index.ts`) for clean imports
- API routes are in the App Router format (`route.ts`)

## Environment Variables

No environment variables are currently required for development. Production deployments may need:

- `HELIO_API_KEY` - For Helio payment integration
- `STRIPE_SECRET_KEY` - When Stripe integration is completed
- `BTCPAY_API_KEY` - When BTCPay integration is completed
