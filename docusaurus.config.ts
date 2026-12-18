import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Employee Wellness Platform — Design Docs',
  tagline: 'Application Guides, Wireframes & User Flows',
  favicon: 'img/assets/favicon.png',

  url: 'https://wellness-design-docs.example.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Wellness Design Docs',
      logo: {
        alt: 'Wellness Platform Placeholder Logo',
        src: 'img/assets/icon.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'designSidebar',
          position: 'left',
          label: 'Documentation',
        },
        { to: '/docs/user-flows', label: 'User Flows', position: 'left' },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Applications',
          items: [
            { label: 'Mobile App', to: '/docs/mobile-app/overview' },
            { label: 'Web Portal', to: '/docs/web-portal/overview' },
            { label: 'Admin Portal', to: '/docs/admin-portal/overview' },
          ],
        },
        {
          title: 'Documentation',
          items: [
            { label: 'User Flows', to: '/docs/user-flows' },
            { label: 'Reference UI Comparison', to: '/docs/mobile-app/reference-ui-comparison' },
          ],
        },
      ],
      copyright: 'Employee Management & Wellness Platform — Design Documentation',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    mermaid: {
      theme: { light: 'neutral', dark: 'dark' },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
