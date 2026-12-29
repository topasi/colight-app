import type { SettingSection } from '@/constants/settings.type';

// Planned settings. The controller cannot change any of these over Bluetooth yet. The values
// are its built-in ones (colight-controller/lib/LightingCore/src/LightingConfig.h).
export const PLANNED_SETTINGS: SettingSection[] = [
  {
    title: 'Welcome effect',
    rows: [
      {
        icon: 'creation',
        title: 'Style',
        description: 'White halo when the ignition turns on',
        value: 'Both sides',
      },
      {
        icon: 'timer-outline',
        title: 'Length',
        description: 'How long the welcome effect lasts',
        value: '1.5 s',
      },
    ],
  },
  {
    title: 'Flasher',
    rows: [
      {
        icon: 'speedometer',
        title: 'Speed',
        description: 'Length of each flash',
        value: '0.1 s',
      },
      {
        icon: 'dots-horizontal',
        title: 'Flashes per burst',
        description: 'Before the short pause',
        value: '3',
      },
    ],
  },
  {
    title: 'On the road',
    rows: [
      {
        icon: 'arrow-left-right-bold',
        title: 'Halo return',
        description: 'Wait after the last turn signal blink',
        value: '1.5 s',
      },
      {
        icon: 'bullhorn-outline',
        title: 'Flash with horn',
        description: 'Beams flash when you use the horn',
        value: 'Off',
      },
    ],
  },
  {
    title: 'Notifications',
    rows: [
      { icon: 'key-variant', title: 'Ignition on', description: 'When the bike is switched on' },
      { icon: 'bluetooth', title: 'Connected', description: 'When the phone finds the controller' },
    ],
  },
  {
    title: 'Controller',
    rows: [
      {
        icon: 'cellphone-arrow-down',
        title: 'Firmware update',
        description: 'Update the controller from this phone',
      },
    ],
  },
];
