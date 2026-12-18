import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  designSidebar: [
    'overview',
    {
      type: 'category',
      label: 'Mobile App',
      items: [
        'mobile-app/overview',
        'mobile-app/wireframes',
        'mobile-app/screens',
        'mobile-app/reference-ui-comparison',
      ],
    },
    {
      type: 'category',
      label: 'Web Portal',
      items: [
        'web-portal/overview',
        'web-portal/pages',
      ],
    },
    {
      type: 'category',
      label: 'Admin Portal',
      items: [
        'admin-portal/overview',
        'admin-portal/wireframes',
        'admin-portal/pages',
      ],
    },
    'user-flows',
  ],
};

export default sidebars;
