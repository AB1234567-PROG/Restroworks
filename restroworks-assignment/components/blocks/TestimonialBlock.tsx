import React from 'react';

interface TestimonialBlockProps {
  quote: string;
  author: string;
}

const TestimonialBlock: React.FC<TestimonialBlockProps> = ({ quote, author }) => {
  return (
    <div className="bg-gray-50 p-6 rounded-lg text-center md:text-left">
      <blockquote className="text-lg italic mb-4">&ldquo;{quote}&rdquo;</blockquote>
      <cite className="text-gray-700 font-medium">- {author}</cite>
    </div>
  );
};

export default TestimonialBlock;