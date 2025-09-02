import { Block } from 'payload';

const Testimonial: Block = {
  slug: 'testimonial',
  labels: { singular: 'Testimonial Block', plural: 'Testimonial Blocks' },
  fields: [
    { name: 'quote', type: 'text', localized: true, required: true },
    { name: 'author', type: 'text', localized: true, required: true },
  ],
};

export { Testimonial };