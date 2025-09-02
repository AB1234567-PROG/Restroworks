import { Block } from 'payload';

const CTA: Block = {
  slug: 'cta',
  labels: { singular: 'CTA Block', plural: 'CTA Blocks' },
  fields: [
    { name: 'text', type: 'text', localized: true, required: true },
    { name: 'link', type: 'text', localized: true, required: true },
  ],
};

export { CTA };