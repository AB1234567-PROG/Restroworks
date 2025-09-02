import Image from 'next/image';
import { draftMode } from 'next/headers';
import { getPayloadClient } from '../../../lib/getPayLoadClient'; // Utility to get Payload client
import { motion } from 'framer-motion';
import { revalidatePath } from 'next/cache';
import { locales } from '../../../lib/config';
import { Block } from '../../../types/payload';
import HeroBlock from '../../../../components/blocks/HeroBlock';
import FeatureBlock from '../../../../components/blocks/FeatureBlock';
import TestimonialBlock from '../../../../components/blocks/TestimonialBlock';
import CTABlock  from '../../../../components/blocks/CTABlock';
import React,{ useState } from 'react';
import type { Page } from '../../../types/payload';


export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'contact' } },
    locale,
    depth: 2,
  });
  const page = result.docs[0];
  return {
    title: page?.meta?.title || 'Contact Us - Restroworks Prototype',
    description: page?.meta?.description || 'Get in touch with us for support or inquiries.',
  };
}

export default async function Contact({ page, locale }: { page: Page; locale: string }) {
  // const { locale } = await params;
  // const draftModeData = await draftMode(); // Await the promise
  // const { isEnabled: isDraft } = draftModeData; // Destructure isEnabled after awaiting
  // const payload = await getPayloadClient();
  // const result = await payload.find({
  //   collection: 'pages',
  //   where: { slug: { equals: 'contact' } },
  //   draft: isDraft,
  //   locale,
  //   depth: 2,
  // });
  // const page = result.docs[0];

  // Fetch the contact form configuration from PayloadCMS
  // const form = await payload.findGlobal({
  //   slug: 'contact-form', // Assumes a global form configuration; adjust if using a block
  //   locale,
  //   depth: 1,
  // });

//   // Assuming a form block or form configuration is part of the page layout or a separate collection
//   const formData = page.layout.find((block) => block.blockType === 'form') || { formId: 'default-contact-form' };
  const [formMessage, setFormMessage] = useState('');

  const handleSubmit = async (formData: FormData) => {
    try{
    const response = await fetch(`/api/form-submissions`, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) throw new Error('Form submission failed');
    setFormMessage('Thank you for your submission!');
      // Optionally, reset the form here
    } catch (error) {
      setFormMessage('There was an error submitting the form. Please try again.');
    }
    // Revalidate the page to reflect any changes if necessary
    // revalidatePath(`/${locale}/contact`);
    // return { success: true, message: 'Thank you for your submission!' };
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{page?.title || 'Contact Us'}</h1>
      {page.layout.map((block:Block, i:number) => (
        <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.2 }}>
          {block.blockType === 'hero' && <HeroBlock {...block} />}
          {block.blockType === 'feature' && <FeatureBlock {...block} />}
          {block.blockType === 'testimonial' && <TestimonialBlock {...block} />}
          {block.blockType === 'cta' && <CTABlock {...block} />}
          {block.blockType === 'form' && (
            <>
            <form action={handleSubmit} className="space-y-4 max-w-md">
              <input type="text" name="name" placeholder="Your Name" className="w-full p-2 border rounded" required />
              <input type="email" name="email" placeholder="Your Email" className="w-full p-2 border rounded" required />
              <textarea name="message" placeholder="Your Message" className="w-full p-2 border rounded" required />
              <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                Submit
              </button>
            </form>
            {formMessage && <div className="mt-4 text-green-600">{formMessage}</div>}
          </>
        )}
        </motion.div>
      ))}
    </div>
  );
}