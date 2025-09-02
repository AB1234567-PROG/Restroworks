import { Block } from 'payload';

const Feature: Block = {
  slug: 'feature',
  labels: { singular: 'Feature Block', plural: 'Feature Blocks' },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    { name: 'description', type: 'text', localized: true, required: true },
    { name: 'icon', type: 'upload', relationTo: 'media' },
  ],
};

export { Feature };