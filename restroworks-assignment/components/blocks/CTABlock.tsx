import React from 'react';
import Link from 'next/link';

interface CTABlockProps {
  text: string;
  link: string;
}

const CTABlock: React.FC<CTABlockProps> = ({ text, link }) => {
  return (
    <div className="text-center py-8">
      <Link href={link} className="inline-block bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition">
        {text}
      </Link>
    </div>
  );
};

export default CTABlock;