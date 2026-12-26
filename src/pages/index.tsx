import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import {devices, deviceDocPath, type Device} from '@site/src/data/devices';

import styles from './index.module.css';

function DeviceCard({device}: {device: Device}) {
  const inProgress = device.status === 'in-progress';
  const imageSources = {
    light: useBaseUrl(device.image.light),
    dark: useBaseUrl(device.image.dark),
  };
  return (
    <div className={styles.reveal}>
      <Link className={clsx('card', styles.deviceCard)} to={deviceDocPath(device)}>
        <div
          className={clsx(
            styles.deviceThumb,
            device.imageHasWhiteBackground && styles.deviceThumbWhite,
          )}>
          <ThemedImage
            className={styles.deviceImage}
            alt={device.title}
            sources={imageSources}
          />
        </div>
        <div className={styles.deviceBody}>
          <Heading as="h2" className={styles.deviceTitle}>
            {device.title}
          </Heading>
          <p className={styles.deviceDescription}>{device.description}</p>
          <span className={styles.deviceMore}>
            {inProgress ? 'Preview (in preparation)' : 'Documentation'} →
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Devices" description={siteConfig.tagline}>
      <header className={clsx(styles.hero, styles.reveal)}>
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>
          {siteConfig.tagline}.
          <br />
          More devices can be found <Link to="https://www.cf-hw.org/harp">here</Link>.
        </p>
      </header>
      <main className={styles.devices}>
        <div className={styles.deviceGrid}>
          {devices.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      </main>
    </Layout>
  );
}
