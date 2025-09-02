
// Define block types
interface BaseBlock {
  blockType: string;
  [key: string]: any; // Flexible for PayloadCMS dynamic fields
}

interface HeroBlockProps extends BaseBlock {
  blockType: 'hero';
  title: string;
  subtitle?: string;
  image?: { url: string; alt: string };
}

interface FeatureBlockProps extends BaseBlock {
  blockType: 'feature';
  title: string;
  description: string;
  icon?: { url: string; alt: string };
}

interface TestimonialBlockProps extends BaseBlock {
  blockType: 'testimonial';
  quote: string;
  author: string;
}

interface CTABlockProps extends BaseBlock {
  blockType: 'cta';
  text: string;
  link: string;
}

interface ProductBlockProps extends BaseBlock {
  blockType: 'product';
  title: string;
  description?: string;
  image?: { url: string; alt: string };
  price?: number;
}

interface FormBlockProps extends BaseBlock {
  blockType: 'form';
  formId: string;
  title?: string;
  description?: string;
  fields?: Array<{
    name: string;
    label: string;
    type: 'text' | 'email' | 'textarea' | 'select' | 'checkbox';
    required?: boolean;
    options?: Array<{ label: string; value: string }>; // for select fields
  }>;
  submitText?: string;
  successMessage?: string;
  errorMessage?: string;
}

export type Block = HeroBlockProps | FeatureBlockProps | TestimonialBlockProps | CTABlockProps | ProductBlockProps | FormBlockProps;

// Define page type
export interface Page {
  title?: string;
  meta?: {
    title?: string;
    description?: string;
    [key: string]: any;
  };
  layout: Block[];
  [key: string]: any; // For any additional dynamic fields
}
