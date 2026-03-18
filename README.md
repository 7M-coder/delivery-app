# Delivery App

A mobile food delivery application built with React Native and Expo. Browse restaurants, add dishes to your cart, and track your order through to delivery.

## Features

- Browse featured restaurants and food categories
- View restaurant menus with dish details
- Add/remove items from your basket
- Order summary with itemized pricing and delivery fee
- Animated order preparation screen with delivery tracking
- Data powered by Sanity CMS

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo |
| Language | TypeScript |
| State Management | Redux Toolkit |
| Navigation | React Navigation |
| Styling | NativeWind (Tailwind CSS) |
| Backend/CMS | Sanity.io |
| Maps | React Native Maps |
| Animations | Lottie React Native |

## Project Structure

```
delivery-app/
├── App.tsx               # App entry point and screen definitions
├── store.ts              # Redux store configuration
├── components/           # Reusable UI components
├── screens/              # Screen components
├── features/             # Redux slices (basket, restaurant)
├── api/                  # Sanity CMS client
├── assets/               # Images, icons, and Lottie animations
└── studio-my-app/        # Sanity CMS Studio
    └── schemaTypes/      # Content models (restaurant, dish, category, featured)
```

## Getting Started

### Prerequisites

- Node.js (LTS)
- Expo CLI: `npm install -g expo-cli`
- [Expo Go](https://expo.dev/client) app on your iOS/Android device, or a simulator

### Installation

```bash
# Install app dependencies
npm install

# Install Sanity Studio dependencies
cd studio-my-app && npm install
```

### Running the App

```bash
# Start the Expo dev server
npm start

# Or target a specific platform
npm run ios
npm run android
npm run web
```

Scan the QR code with Expo Go to run on your device.

### Running Sanity Studio

```bash
cd studio-my-app

npm run dev      # Start local studio
npm run build    # Build for production
npm run deploy   # Deploy to Sanity hosting
```

## Screens

| Screen | Description |
|--------|-------------|
| Home | Featured restaurants, categories, and search |
| Restaurant | Menu items, ratings, and add-to-basket |
| Basket | Cart review, pricing breakdown, and checkout |
| Preparation | Order confirmation with animated delivery status |

## Content Management

Restaurant data (menus, categories, featured sections) is managed through the Sanity Studio located in `studio-my-app/`. The app connects to a Sanity project with dataset `production`.

To use your own Sanity backend, update the `projectId` in [api/sanity.ts](api/sanity.ts) and [studio-my-app/sanity.config.ts](studio-my-app/sanity.config.ts).
