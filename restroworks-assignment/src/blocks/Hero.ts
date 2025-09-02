import { Block } from 'payload';

const Hero: Block = {
  slug: 'hero',
  labels: { singular: 'Hero Block', plural: 'Hero Blocks' },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    { name: 'subtitle', type: 'text', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
};

export { Hero }