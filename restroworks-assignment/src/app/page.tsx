
import Image from 'next/image';
import { draftMode } from 'next/headers';
import { getPayloadClient } from '../lib/getPayLoadClient'; // Utility to get Payload client
import HeroBlock from '../../components/blocks/HeroBlock';
import FeatureBlock from '../../components/blocks/FeatureBlock';
import TestimonialBlock from '../../components/blocks/TestimonialBlock';
import CTABlock  from '../../components/blocks/CTABlock';
import { motion } from 'framer-motion';
import { locales } from '../lib/config';
import { Block } from '../types/payload';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const draftModeData = await draftMode(); // Await the promise
  const { isEnabled: isDraft } = draftModeData; // Destructure isEnabled after awaiting

  const payload = await getPayloadClient();
  const result = await payload.find({
  collection: 'pages',
  where: { slug: { equals: 'home' } },
  draft: isDraft,
  locale,
  depth: 2,
});
  const page = result.docs[0];
  return {
    title: page?.meta?.title,
    description: page?.meta?.description,
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const draftModeData = await draftMode(); // Await the promise
  const { isEnabled: isDraft } = draftModeData; // Destructure isEnabled after awaiting
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    draft: isDraft,
    locale,
    depth: 2,
  });
  const page = result.docs[0];

  return (
    <div className="container mx-auto p-4">
      {page.layout.map((block:Block, i:number) => (
        <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.2 }}>
          {block.blockType === 'hero' && <HeroBlock {...block} />}
          {block.blockType === 'feature' && <FeatureBlock {...block} />}
          {block.blockType === 'testimonial' && <TestimonialBlock {...block} />}
          {block.blockType === 'cta' && <CTABlock {...block} />}
        </motion.div>
      ))}
    </div>
  );
}