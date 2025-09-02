import { buildConfig, SanitizedConfig } from 'payload';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { seoPlugin } from '@payloadcms/plugin-seo';
import { formBuilderPlugin } from '@payloadcms/plugin-form-builder';
import path from 'path';

const secret = process.env.PAYLOAD_SECRET;
if (!secret) {
  throw new Error('PAYLOAD_SECRET is not defined in environment variables');
}

const dbUri = process.env.DATABASE_URI;
if (!dbUri) {
  throw new Error('DATABASE_URI is not defined in environment variables');
}

buildConfig({
  editor: lexicalEditor(),
  collections: [
    {
      slug: 'pages',
      fields: [
        { name: 'slug', type: 'text' },
        { name: 'meta', type: 'group', fields: [
          { name: 'title', type: 'text' },
          { name: 'description', type: 'text' },
        ] },
      ],
    },
  ],
  secret,
  db: mongooseAdapter({ url: dbUri, }),
  localization: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    fallback: true,
  },
  globals: [
  {
    slug: 'navigation',
    fields: [
      {
        name: 'navItems',
        type: 'array',
        fields: [
          { name: 'label', type: 'text' },
          { name: 'href', type: 'text' },
        ],
      },
    ],
  },
  {
    slug: 'footer',
    fields: [
      { name: 'companyInfo', type: 'text' },
      {
        name: 'links',
        type: 'array',
        fields: [
          { name: 'label', type: 'text' },
          { name: 'href', type: 'text' },
        ],
      },
      { name: 'contactInfo', type: 'text' },
    ],
  },
],
  plugins: [
    seoPlugin({
      collections: ['pages'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => `${doc.title} - Restroworks Prototype`,
      generateDescription: ({ doc }) => doc.excerpt || 'Default description',
      tabbedUI: true,
    }),
    formBuilderPlugin({
      fields: {
        text: true,
        textarea: true,
        email: true,
        checkbox: true,
      },
      formOverrides: {
        slug: 'contact-forms',
        fields: ({ defaultFields }) => [...defaultFields],
      },
      formSubmissionOverrides: {
        slug: 'contact-submissions',
      },
    }),
  ],
  admin: {
    livePreview: {
      url: ({ data, locale }) => `http://localhost:3000/${locale?.code || 'en'}/${data.slug !== 'home' ? data.slug : ''}?preview=true`,
      collections: ['pages'],
      breakpoints: [{ label: 'Mobile', name: 'mobile', width: 375, height: 667 }],
    },
  },
  upload: {
    limits: {
      fileSize: 5000000, // 5MB
    },
  },
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
});

