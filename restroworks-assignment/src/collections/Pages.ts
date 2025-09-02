import { CollectionConfig } from 'payload';
import { Hero } from '../blocks/Hero';
import { Feature } from '../blocks/Feature';
import { Testimonial } from '../blocks/Testimonial';
import { CTA } from '../blocks/CTA';

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    { name: 'slug', type: 'text', required: true, index: true },
    { name: 'excerpt', type: 'text', localized: true },
    {
      name: 'layout',
      type: 'blocks',
      localized: true,
      blocks: [Hero, Feature, Testimonial, CTA],
    },
    // SEO fields added by plugin
  ],
};