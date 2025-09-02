import Image from 'next/image';
import { draftMode } from 'next/headers';
import { getPayloadClient } from '../../../lib/getPayLoadClient'; // Utility to get Payload client
import FeatureBlock from '../../../../components/blocks/FeatureBlock';
import HeroBlock from '../../../../components/blocks/HeroBlock';
import TestimonialBlock from '../../../../components/blocks/TestimonialBlock';
import CTABlock from '../../../../components/blocks/CTABlock';
import { motion } from 'framer-motion';
import { locales } from '../../../lib/config';
import { Block } from '../../../types/payload';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'products' } },
    locale,
    depth: 2,
  });
  const page = result.docs[0];
  
  return {
    title: page?.meta?.title || 'Products - Restroworks Prototype',
    description: page?.meta?.description || 'Explore our range of products and features.',
  };
}

export default async function Products({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const draftModeData = await draftMode(); // Await the promise
  const { isEnabled: isDraft } = draftModeData; // Destructure isEnabled after awaiting
  const payload = await getPayloadClient();
  const result = await payload.find({
  collection: 'pages',
  where: { slug: { equals: 'products' } },
  draft: isDraft,
  locale,
  depth: 2,
});
const page = result.docs[0];

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{page?.title || 'Our Products'}</h1>
      {page.layout.map((block:Block, i:number) => (
        <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.2 }}>
          {block.blockType === 'hero' && <HeroBlock {...block} />}
          {block.blockType === 'feature' && <FeatureBlock {...block} />}
          {block.blockType === 'testimonial' && <TestimonialBlock {...block} />}
          {block.blockType === 'cta' && <CTABlock {...block} />}
          {block.blockType === 'product' && <div className="p-4 bg-gray-100">{block.title || 'Product Item'}</div>} {/* Custom product block */}
        </motion.div>
      ))}
    </div>
  );
}