import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {devices, deviceDocPath} from './src/data/devices';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Devices Docs',
  tagline:
    'Documentation for the Harp devices developed at the Hardware and Software Platform of the Champalimaud Foundation',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://fchampalimaud.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/hwsw_docs',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'fchampalimaud', // Usually your GitHub org/user name.
  projectName: 'hwsw_docs', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Same fonts as the Hardware and Software Platform website.
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;800&family=JetBrains+Mono:wght@400;700&display=swap',
  ],

  plugins: [
    require.resolve('docusaurus-lunr-search')
  ],

  // Updates the year of the footer when a page is opened.
  clientModules: ['./src/clientModules/footerYear.ts'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          sidebarCollapsible: false,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Picture shown when a page is shared in a chat or social network.
    image: 'img/social_card.png',
    colorMode: {
      // Light is the look of the main website.
      defaultMode: 'light',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Devices Docs',
      logo: {
        alt: 'Champalimaud Foundation Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo_white.svg',
      },
      items: [
        {
          type: 'dropdown',
          label: 'Devices',
          position: 'left',
          // Built from the device registry in `src/data/devices.ts`.
          items: devices.map((device) => ({
            label: device.title,
            to: deviceDocPath(device),
          })),
        },
        {
          href: 'https://www.cf-hw.org/',
          label: 'cf-hw.org',
          position: 'right',
        },
        {
          href: 'https://github.com/fchampalimaud/hwsw_docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          label: 'www.cf-hw.org',
          href: 'https://www.cf-hw.org/',
        },
      ],
      copyright: `© <span id="footer-year">${new Date().getFullYear()}</span> Hardware and Software Platform | Champalimaud Foundation`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
