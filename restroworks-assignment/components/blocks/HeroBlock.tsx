import React from 'react';
import Image from 'next/image';

interface HeroBlockProps {
  title: string;
  subtitle?: string;
  image?: {
    url: string;
    alt: string;
  };
}

const HeroBlock: React.FC<HeroBlockProps> = ({ title, subtitle, image }) => {
  return (
    <section className="bg-gray-100 py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-4">{title}</h1>
          {subtitle && <p className="text-lg text-gray-600">{subtitle}</p>}
        </div>
        {image && (
          <div className="flex-1">
            <Image
              src={image.url}
              alt={image.alt || 'Hero image'}
              width={600}
              height={400}
              className="rounded-lg object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroBlock;