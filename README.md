# Tactology Mobile App

A React Native app built with Expo SDK 54 and Expo Router.

## How to Run

### Prerequisites
- Bun
- Expo Go on a device, or iOS Simulator / Android Emulator

### Install dependencies

```bash
bun install
```

### Start the app

```bash
bun start
```

Then in the Expo terminal:
- `i` for iOS Simulator
- `a` for Android Emulator
- `w` for web
- or scan the QR code with Expo Go

### Useful commands

```bash
bun run ios
bun run android
bun run web
bun run lint
```

If you hit stale Metro cache issues:

```bash
bunx expo start --clear
```

## Libraries Used

Core:
- `expo`, `react`, `react-native`
- `expo-router` (file-based navigation)
- `expo-status-bar`, `expo-splash-screen`

UI and interaction:
- `@expo/vector-icons`
- `react-native-gesture-handler`
- `react-native-reanimated`
- `react-native-worklets`
- `react-native-safe-area-context`
- `react-native-screens`
- `@gorhom/bottom-sheet`

State and data:
- `zustand` (app state)
- `date-fns` (date formatting/logic)
- `@faker-js/faker` (typed mock data generation)

Tooling:
- TypeScript
- ESLint (`eslint-config-expo`)

## Architectural Decisions

### 1. Expo Router for navigation
- Routing lives in `app/`.
- Root layout is `app/_layout.tsx`.
- `app/index.tsx` redirects directly to `/(tabs)/home`.
- Primary app navigation uses tab routes in `app/(tabs)/`:
  - `home`
  - `schedule`
  - `publications`
  - `profile`

### 2. Screen-to-route separation
- Route files are lightweight wrappers.
- Screen implementation is in `src/screens/*`.
- Reusable UI lives in `src/components/*`.

### 3. Zustand for feature stores
- `src/store/scheduleStore.ts` handles schedule filters, selected shift, and loading/error state.
- `src/store/publicationsStore.ts` handles publication list, search query, and loading/error state.

### 4. Service layer abstraction
- API calls are isolated in `src/services/api.ts`.
- App is currently configured to use local mock data (`USE_MOCK = true`).

### 5. Typed mock data strategy
- `src/data/mockData.ts` generates deterministic fixtures with `faker.seed(2026)`.
- Shared contracts are defined in `src/types/index.ts`.

## Implementation Notes

- Authentication/OTP flow has been removed from routing.
- Schedule details use `@gorhom/bottom-sheet` in `src/components/modals/ShiftDetailModal.tsx`.
- Reanimated/worklets are pinned for runtime compatibility:
  - `react-native-reanimated`: `4.1.1`
  - `react-native-worklets`: `0.5.1`
- The app runs without a backend because mocks are enabled.

## Project Structure

- `app/` Expo Router route tree
- `src/screens/` screen implementations
- `src/components/` reusable components
- `src/store/` Zustand stores
- `src/services/` API layer
- `src/data/` Faker mock data
- `src/constants/` design tokens
- `src/types/` shared TypeScript types
