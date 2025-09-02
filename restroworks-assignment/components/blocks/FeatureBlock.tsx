import React from 'react';
import Image from 'next/image';

interface FeatureBlockProps {
  title: string;
  description: string;
  icon?: {
    url: string;
    alt: string;
  };
}

const FeatureBlock: React.FC<FeatureBlockProps> = ({ title, description, icon }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex flex-col items-center md:flex-row md:items-start gap-4">
        {icon && (
          <div className="mb-4 md:mb-0">
            <Image src={icon.url} alt={icon.alt || 'Feature icon'} width={50} height={50} />
          </div>
        )}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default FeatureBlock;