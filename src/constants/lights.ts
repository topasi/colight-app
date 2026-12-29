import type { LampPosition, LightId, LightInfo } from '@/constants/lights.type';

export const LIGHT_IDS: LightId[] = ['halo', 'beam', 'flasher'];

export const LIGHTS: Record<LightId, LightInfo> = {
  halo: {
    title: 'Halo',
    subtitle: 'Ring light',
    icon: 'circle-double',
    activeIcon: 'record-circle',
  },
  beam: {
    title: 'Main beam',
    tabLabel: 'Beam',
    subtitle: 'Road light',
    icon: 'car-light-high',
    activeIcon: 'car-light-high',
  },
  flasher: {
    title: 'Flasher',
    subtitle: 'Bursts on the main beams',
    icon: 'alarm-light-outline',
    activeIcon: 'alarm-light',
  },
};

// The four lamps on the bike, laid out as the rider sees them.
export const LAMPS: LampPosition[] = [
  { id: 'left-large', name: 'Primary', side: 'Left', size: '4.5"' },
  { id: 'right-large', name: 'Primary', side: 'Right', size: '4.5"' },
  { id: 'left-small', name: 'Secondary', side: 'Left', size: '3.5"' },
  { id: 'right-small', name: 'Secondary', side: 'Right', size: '3.5"' },
];
