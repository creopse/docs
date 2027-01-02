import { type DefaultTheme } from '@viteplus/versions'

export const en = {
  lang: 'en',
  label: 'English',
  description: 'Creopse documentation.',

  themeConfig: {
    nav: nav(),
    siteTitle: false as const,

    sidebar: {
      '/developers/': { base: '/developers/', items: developerDocs() },
      '/users/': { base: '/users/', items: userGuide() },
    },

    footer: {
      // message: 'Released under the MIT License.',
      copyright: `Copyright © ${new Date().getFullYear()} <a href="https://edpage.net" target="_blank">edPage</a>`,
    },

    editLink: {
      pattern: ({ filePath }: { filePath: string }) => {
        return `https://github.com/creopse/docs/edit/master/src/${filePath.replace(
          '/docs',
          '',
        )}`
      },
      text: 'Suggest changes to this page',
    },
  },
}

function nav() {
  return {
    root: [
      {
        text: 'Developer Docs',
        link: '/developers/getting-started/introduction',
      },
      { text: 'User Guide', link: '/users/getting-started' },
      {
        text: 'Support & Updates',
        items: [
          {
            text: 'Release notes',
            link: 'release-notes',
          },
          {
            text: 'Report a bug',
            link: 'https://github.com/creopse/creopse/issues',
            target: '_blank',
            rel: 'noopener',
          },
        ],
      },
      { component: 'VersionSwitcher' },
    ],
  }
}

function developerDocs(): DefaultTheme.SidebarItem[] {
  return [
    {
      text: 'Getting started',
      collapsed: false,
      items: [
        { text: 'Introduction', link: 'getting-started/introduction' },
        { text: 'Core concepts', link: 'getting-started/core-concepts' },
        { text: 'Installation', link: 'getting-started/installation' },
      ],
    },
    {
      text: 'Development',
      collapsed: false,
      items: [
        { text: 'Template structure', link: 'development/template-structure' },
        { text: 'Configuration', link: 'development/configuration' },
        { text: 'Sections & Widgets', link: 'development/sections-widgets' },
        { text: 'Pages', link: 'development/pages' },
        { text: 'Content models', link: 'development/content-models' },
        { text: 'Permalinks', link: 'development/permalinks' },
        { text: 'Search engines', link: 'development/seo' },
        { text: 'Menus', link: 'development/menus' },
        { text: 'Utilities', link: 'development/utilities' },
      ],
    },
    {
      text: 'Backend',
      collapsed: false,
      items: [
        { text: 'Authentication', link: 'development/authentication' },
        { text: 'API & Endpoints', link: 'development/api-endpoints' },
        { text: 'Updating Creopse', link: 'development/updating-creopse' },
      ],
    },
    {
      text: 'Administration panel',
      collapsed: false,
      items: [
        {
          text: 'Content management',
          link: 'admin-panel/content-management/getting-started',
          items: [
            {
              text: 'Platform identity',
              link: 'admin-panel/content-management/platform-identity',
            },
            {
              text: 'Menus',
              link: 'admin-panel/content-management/menus',
            },
            {
              text: 'Pages',
              link: 'admin-panel/content-management/pages',
            },
            {
              text: 'Content models',
              link: 'admin-panel/content-management/content-models',
            },
            {
              text: 'Permalinks',
              link: 'admin-panel/content-management/permalinks',
            },
            {
              text: 'Redirects',
              link: 'admin-panel/content-management/redirects',
            },
            {
              text: 'Newsletter',
              link: 'admin-panel/content-management/newsletter',
            },
            {
              text: 'Ads',
              link: 'admin-panel/content-management/ads',
            },
            {
              text: 'Videos',
              link: 'admin-panel/content-management/videos',
            },
            {
              text: 'Visual editor',
              link: 'admin-panel/content-management/visual-editor',
            },
          ],
        },
        {
          text: 'User & Role management',
          link: 'admin-panel/user-role-management',
        },
        { text: 'Forms', link: 'admin-panel/forms' },
        { text: 'Media management', link: 'admin-panel/media-management' },
        { text: 'Plugins', link: 'admin-panel/plugins' },
        { text: 'Customization', link: 'admin-panel/customization' },
        { text: 'AI assistant', link: 'admin-panel/assistant' },
        { text: 'Webhooks', link: 'admin-panel/webhooks' },
      ],
    },
    {
      text: 'Resources',
      collapsed: false,
      items: [
        { text: 'CLI', link: 'resources/cli' },
        { text: 'Production deployment', link: 'deployment/production' },
        { text: 'Create a plugin', link: 'plugins-development/basics' },
        { text: 'Admin pages of a plugin', link: 'plugins-development/admin-pages' },
        { text: 'Plugin reference', link: 'plugins-development/reference' },
        { text: 'FAQ', link: 'resources/faq' },
      ],
    },
  ]
}

function userGuide(): DefaultTheme.SidebarItem[] {
  return [
    { text: 'Getting started', link: 'getting-started' },
    {
      text: 'Sections',
      collapsed: false,
      items: [
        { text: 'Dashboard', link: 'sections/dashboard' },
        { text: 'Media library', link: 'sections/media-library' },
        { text: 'Content management', link: 'sections/content-management' },
        { text: 'Visual editor', link: 'sections/visual-editor' },
        { text: 'News management', link: 'sections/news-management' },
        { text: 'AI assistant', link: 'sections/assistant' },
        { text: 'User management', link: 'sections/user-management' },
        { text: 'Access management', link: 'sections/access-management' },
        { text: 'Account info', link: 'sections/account-info' },
        { text: 'Plugins', link: 'sections/plugins' },
        { text: 'Backups', link: 'sections/backups' },
        { text: 'Settings', link: 'sections/settings' },
      ],
    },
    {
      text: 'Support',
      collapsed: false,
      items: [{ text: 'FAQ', link: 'support/faq' }],
    },
  ]
}
