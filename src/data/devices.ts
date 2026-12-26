/**
 * Single source of truth for the devices documented on this site.
 *
 * Used by the homepage device index (`src/pages/index.tsx`) and by the
 * navbar "Devices" dropdown (`docusaurus.config.ts`).
 *
 * To document a new device:
 *  1. create `docs/<id>/` with at least an `overview.md`;
 *  2. add a sidebar for that folder in `sidebars.ts`;
 *  3. add its pictures to `static/img/devices/<id>/`, with `device.webp` as the homepage picture;
 *  4. add an entry below.
 */

export type DeviceStatus = 'available' | 'in-progress';

/** Theme aware image sources, as site-root absolute paths under `static/`. */
export type DeviceImage = {
  light: string;
  dark: string;
};

/** Picture of the whole device. A transparent background works in both themes. */
const devicePicture = (id: string): DeviceImage => ({
  light: `/img/devices/${id}/device.webp`,
  dark: `/img/devices/${id}/device.webp`,
});

/** Artwork shown for devices that do not have their own drawings yet. */
export const placeholderImage: DeviceImage = {
  light: '/img/devices/placeholder.svg',
  dark: '/img/devices/placeholder_dark.svg',
};

export type Device = {
  /** Folder name under `docs/`, also used as the URL segment. */
  id: string;
  /** Full device name. */
  title: string;
  /** Short summary shown on the homepage card. */
  description: string;
  /** Route of the device landing document. */
  docId: string;
  /** Image shown on the homepage card. */
  image: DeviceImage;
  /** Set when the image is not transparent, so the area around it is white too. */
  imageHasWhiteBackground?: boolean;
  /** Publication state of the documentation. */
  status: DeviceStatus;
  /** Optional link to the device hardware repository. */
  repo?: string;
};

export const devices: Device[] = [
  {
    id: 'olfactometer',
    title: 'Harp Olfactometer',
    description:
      'Modular odor delivery system with up to four independent odor channels, ' +
      'flow regulation in closed loop and low latency odor presentation.',
    docId: 'olfactometer/overview',
    image: devicePicture('olfactometer'),
    status: 'available',
    repo: 'https://github.com/harp-tech/device.olfactometer',
  },
  {
    id: 'flypad-controller',
    title: 'Harp FlyPAD Controller',
    description:
      'Acquisition and multiplexing board for the flyPAD system, monitoring ' +
      'feeding behavior in Drosophila across up to 32 capacitance based arenas.',
    docId: 'flypad-controller/overview',
    image: devicePicture('flypad-controller'),
    status: 'available',
  },
  {
    id: 'current-driver',
    title: 'Harp Current Driver',
    description:
      'Two channel precision current source for optogenetic stimulation, ' +
      'driving LEDs up to 500 mA with device generated pulses and ramps.',
    docId: 'current-driver/overview',
    image: devicePicture('current-driver'),
    status: 'available',
    repo: 'https://github.com/fchampalimaud/device.currentdriver',
  },
  {
    id: 'tec-controller',
    title: 'Harp TEC Controller',
    description:
      'Temperature controller that heats and cools with a Peltier module, from ' +
      '-15 to 75 °C, with the control loop closed in the device or in software.',
    docId: 'tec-controller/overview',
    image: devicePicture('tec-controller'),
    status: 'available',
  },
  {
    id: 'syringe-pump',
    title: 'Harp Syringe Pump',
    description:
      'Stepper motor syringe pump that delivers small and reproducible liquid ' +
      'volumes. The board can also be used as a general stepper motor driver.',
    docId: 'syringe-pump/overview',
    image: devicePicture('syringe-pump'),
    imageHasWhiteBackground: true,
    status: 'available',
    repo: 'https://github.com/harp-tech/device.syringepump',
  },
  {
    id: 'fish-feeder',
    title: 'Harp Fish Feeder',
    description:
      'Automatic pellet dispenser for behavior experiments with fish. It clamps to ' +
      'the wall of the tank and delivers up to 39 pellets, one at a time.',
    docId: 'fish-feeder/overview',
    image: devicePicture('fish-feeder'),
    status: 'available',
    repo: 'https://bitbucket.org/fchampalimaud/device.pump.fishfeeder',
  },
];

/** Convenience helper: the `/docs/...` route of a device landing document. */
export function deviceDocPath(device: Device): string {
  return `/docs/${device.docId}`;
}
