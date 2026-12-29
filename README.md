<picture>
  <source media="(prefers-color-scheme: dark)" srcset="design/logo/d-combined.svg" />
  <img src="design/logo/d-combined-on-light.svg" alt="CoLight" width="220" />
</picture>

# CoLight App

Phone app for the CoLight motorcycle lighting controller. It is built with Expo and React Native, and pairs with the
ESP32 firmware in [colight-controller](https://github.com/topasi/colight-controller).

> **Status:** the Bluetooth connection is written and unit-tested, but not yet tried with a real phone and controller.
> Without a connection the app runs in demo mode: the controls only change state inside the app.

## Controls

| Control   | Options                    | Notes                                       |
| --------- | -------------------------- | ------------------------------------------- |
| Halo      | Off, White, Amber          | Ring light on all four lamps                |
| Main beam | Off, Low, Low + High       |                                             |
| Flasher   | Off, Alternating, Together | Bursts on the main beams                    |
| Presets   | Built in, or your own      | Sets the lights together, tap again for off |
| All off   |                            | Turns off all lights, keeps brightness      |

The bottom navigation has a Home tab (battery, live status, lamp temperatures and presets) and one tab per light, each
with its own on/off card. The raised button in the middle turns all lights off, and back on as they were. Parts marked
**Coming soon** only hold their place in the design, because the controller does not support them yet: brightness per
light, schedule, battery voltage, lamp temperature, effect settings, notifications and firmware updates.

The app only requests modes; the controller decides what the lamps do. Turn signals and the passing light always take
priority on the bike.

## Getting started

You need Node.js 22.13 or newer (an LTS version) and Yarn. Bluetooth needs a real phone with a development build; Expo Go
only runs demo mode. To build and install on an Android phone connected by USB (Android Studio's SDK required):

```bash
yarn install
yarn expo run:android --device
```

After that, a rebuild is only needed when native packages or `app.json` change. For daily work:

```bash
yarn start
```

## Connecting to the controller

Tap the orange **Connect** card on the Home screen. It asks for the Bluetooth permission and to turn Bluetooth on if it is off (on iPhone, turn it
on yourself) and opens the Bluetooth screen, which follows the search. The first time, the phone asks for the controller's own 6-digit code. The
message format and pairing steps are in
[colight-controller/docs/bluetooth.md](https://github.com/topasi/colight-controller/blob/main/docs/bluetooth.md).

After that the app reconnects by itself: when it opens, when you come back to it, and after a lost connection. **Disconnect** stops
this until you connect again.

## Checks

```bash
yarn format:check
yarn lint
yarn typecheck
yarn test
```

## Layout

```text
src/app/                  Expo Router routes: one small file per screen; (tabs)/ holds the bottom navigation
src/pages/                the screens: Home, Connect, Light (halo, beam, flasher), Presets, Settings
src/components/           shared parts: tiles, buttons, lamp picture, connection card, inline messages, popups
src/contexts/             shares the lighting state and connection between screens
src/hooks/                lighting state, one light's controls, presets
src/services/             controller connection (scan, pair, send, receive) and preset storage
src/helpers/              Bluetooth message format and mode helpers
src/lib/                  loads the Bluetooth library
src/constants/            lighting modes, presets, planned settings, Bluetooth ids and theme
src/assets/images/        app icons, lamp and motorcycle renders, and road photos cut from led-colight.com product images
src/testing/              render helper for tests
design/logo/              logo and app icon as SVG (vector masters)
```

The modes in `src/constants/lighting.type.ts` mirror the firmware's `lib/LightingCore/src/Types.h`. Keep the two in sync.
