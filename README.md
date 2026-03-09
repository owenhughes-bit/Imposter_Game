# Imposter

A social deduction mobile game built with React Native and Expo. 15 club members are displayed in a grid, each with a word — 14 words share a theme, and one is the odd one out. Tap who you think is the imposter and find out if you're right.

## Demo
> Run locally with Expo Go (see below)

## Features
- Random word set selection each round
- Tap to select a member, highlighted with a glowing border
- Result screen reveals if you were correct, the real imposter, and the odd word out
- Play again or return home after each round

## Tech Stack
- React Native + Expo
- TypeScript
- React Navigation (Native Stack)

## Concepts Used
- `useState` and `useEffect` for game state and round initialization
- `FlatList` with `numColumns` for the member grid
- Component-based architecture (`MemberCard`)
- Props and conditional styling
- Passing parameters between screens

## Getting Started

```bash
git clone https://github.com/yourusername/imposter
cd imposter
npm install
npx expo start
```

Scan the QR code with Expo Go on your phone to run the app.