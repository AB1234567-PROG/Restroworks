import { locales } from "./config";
type Dictionary = {
  nav: Record<string, string>;
  footer: Record<string, string>;
  // Add other sections as needed
};

const dict = {
  default: {
    greeting: "Hello",
    goodbye: "Goodbye",
    thankYou: "Thank you"
  },
  en: {
    greeting: "Hello",
    goodbye: "Goodbye",
    thankYou: "Thank you"
  },
  es: {
    greeting: "Hola",
    goodbye: "Adiós",
    thankYou: "Gracias"
  }
};
  

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  //Use a default locale if none is provided
  const safeLocale = locale || 'en';
  try {
    // Dynamically import the dictionary JSON for the given locale
    if (!locales.includes(locale as any)) {
      throw new Error(`Locale "${safeLocale}" is not supported.`);
    }
    const dict = await import(`../dictionaries/${safeLocale}.json`);
    return dict.default;
  } catch (e) {
    if (!locale) {
      const dict = await import(`../dictionaries/${safeLocale}.json`);
    console.warn('Locale is undefined, falling back to default dictionary');
    return dict.default;
    }
    throw new Error(`No dictionary found for locale "${safeLocale}"`);
  }
};