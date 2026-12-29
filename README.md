<img src="src/assets/images/colight-logo.png" alt="CoLight" width="220" />

# colight-app

Phone app for the CoLight motorcycle lighting controller. It is built with Expo and React Native, and pairs with the
ESP32 firmware in [colight-controller](https://github.com/topasi/colight-controller).

> **Status: demo mode.** The app is not connected to the controller yet. The controls only change state inside the app;
> Bluetooth comes later.

## Controls

| Control    | Options                    | Notes                                  |
| ---------- | -------------------------- | -------------------------------------- |
| Halo       | Off, White, Amber          | Ring light on all four lamps           |
| Main beam  | Off, Low, Low + High       |                                        |
| Flasher    | Off, Alternating, Together | Bursts on the main beams               |
| Brightness | 40%, 70%, 100%             | Resets to 100% at every ignition       |
| All off    |                            | Turns off all lights, keeps brightness |

The app only requests modes; the controller decides what the lamps do. Turn signals and the passing light always take
priority on the bike.

## Getting started

You need Node.js 22.13 or newer (an LTS version), Yarn, and Expo Go or an emulator that supports the Expo SDK version in
`package.json`.

```bash
yarn install
yarn start
```

Then scan the QR code with your phone, or press `a` for Android or `i` for iOS (macOS only).

## Checks

```bash
yarn format:check
yarn lint
yarn typecheck
yarn test
```

## Layout

```text
src/App.tsx               providers and theme
src/pages/Lighting/       the single control screen and its mode cards
src/hooks/useLighting.ts  requested lighting state (Bluetooth will plug in here)
src/constants/            lighting modes, options and theme
src/assets/images/        logo
```

The modes in `src/constants/lighting.type.ts` mirror the firmware's `lib/LightingCore/src/Types.h`. Keep the two in sync.
